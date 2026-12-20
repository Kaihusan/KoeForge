"""Self-contained PyTorch RVC v1/v2 inference architecture (zero fairseq dependency).

Implements the standard Retrieval-based Voice Conversion v1 (256-dim) and v2 (768-dim)
SynthesizerTrnMs*NSFsid generator graph and a fast pure-NumPy YIN F0 estimator so
`.pth` models trained in Google Colab / Applio / RVC-WebUI can run directly on CPU or CUDA.
"""

from __future__ import annotations

import math
from typing import Any

import numpy as np


def estimate_f0_yin(
    audio: np.ndarray,
    sr: int = 16000,
    hop_length: int = 160,
    f0_min: float = 50.0,
    f0_max: float = 1100.0,
    threshold: float = 0.15,
) -> np.ndarray:
    """Fast vectorized YIN pitch estimator in pure NumPy (CPU-friendly, zero extra weights)."""
    frame_length = 1024
    min_lag = max(2, int(sr / f0_max))
    max_lag = min(frame_length // 2, int(sr / f0_min))

    pad = frame_length // 2
    x = np.pad(audio.astype(np.float32), (pad, pad), mode="reflect")
    num_frames = 1 + (len(x) - frame_length) // hop_length
    f0 = np.zeros(num_frames, dtype=np.float32)

    for i in range(num_frames):
        start = i * hop_length
        frame = x[start : start + frame_length]
        energy = float(np.mean(frame * frame))
        if energy < 1e-6:
            continue

        # Autocorrelation via FFT for O(N log N) speed
        fft_size = 2048
        spec = np.fft.rfft(frame, n=fft_size)
        acf = np.fft.irfft(spec * np.conj(spec), n=fft_size)[: max_lag + 1]

        # Cumulative difference function d(tau)
        sq = frame * frame
        csum = np.concatenate(([0.0], np.cumsum(sq)))
        window_len = frame_length - max_lag
        e0 = csum[window_len]
        taus = np.arange(max_lag + 1)
        e_tau = csum[window_len + taus] - csum[taus]
        # Difference approximation aligned to standard YIN
        d = np.maximum(0.0, e0 + e_tau - 2.0 * acf[: max_lag + 1])

        cmndf = np.ones_like(d)
        running_sum = np.cumsum(d[1:])
        denom = np.where(running_sum > 1e-9, running_sum, 1.0)
        cmndf[1:] = d[1:] * np.arange(1, max_lag + 1) / denom

        search = cmndf[min_lag:max_lag]
        below = np.where(search < threshold)[0]
        if below.size > 0:
            tau = int(below[0]) + min_lag
            while tau + 1 < max_lag and cmndf[tau + 1] < cmndf[tau]:
                tau += 1
        else:
            tau = int(np.argmin(search)) + min_lag
            if cmndf[tau] > 0.45:
                continue

        # Parabolic interpolation around tau
        if 1 <= tau < max_lag - 1:
            s0, s1, s2 = cmndf[tau - 1], cmndf[tau], cmndf[tau + 1]
            denom_p = s0 - 2.0 * s1 + s2
            if abs(denom_p) > 1e-9:
                tau_refined = tau + 0.5 * (s0 - s2) / denom_p
            else:
                tau_refined = float(tau)
        else:
            tau_refined = float(tau)

        if tau_refined > 0:
            freq = sr / tau_refined
            if f0_min <= freq <= f0_max:
                f0[i] = freq

    return f0


def build_rvc_synthesizer(checkpoint: dict[str, Any], device: str = "cpu"):
    """Instantiate and load an RVC v1/v2 PyTorch synthesizer from a `.pth` checkpoint dict."""
    import torch
    import torch.nn as nn
    import torch.nn.functional as F
    from torch.nn.utils.parametrizations import weight_norm

    LRELU_SLOPE = 0.1

    def get_padding(kernel_size: int, dilation: int = 1) -> int:
        return int((kernel_size * dilation - dilation) / 2)

    def sequence_mask(length: torch.Tensor, max_length: int | None = None) -> torch.Tensor:
        if max_length is None:
            max_length = int(length.max().item())
        x = torch.arange(max_length, dtype=length.dtype, device=length.device)
        return x.unsqueeze(0) < length.unsqueeze(1)

    def fused_add_tanh_sigmoid_multiply(input_a, input_b, n_channels):
        n_channels_int = int(n_channels[0])
        in_act = input_a + input_b
        t_act = torch.tanh(in_act[:, :n_channels_int, :])
        s_act = torch.sigmoid(in_act[:, n_channels_int:, :])
        return t_act * s_act

    class LayerNorm(nn.Module):
        def __init__(self, channels: int, eps: float = 1e-5):
            super().__init__()
            self.channels = channels
            self.eps = eps
            self.gamma = nn.Parameter(torch.ones(channels))
            self.beta = nn.Parameter(torch.zeros(channels))

        def forward(self, x: torch.Tensor) -> torch.Tensor:
            x = x.transpose(1, -1)
            x = F.layer_norm(x, (self.channels,), self.gamma, self.beta, self.eps)
            return x.transpose(1, -1)

    class MultiHeadAttention(nn.Module):
        def __init__(self, channels, out_channels, n_heads, p_dropout=0.0, window_size=None):
            super().__init__()
            self.channels = channels
            self.out_channels = out_channels
            self.n_heads = n_heads
            self.window_size = window_size
            self.k_channels = channels // n_heads
            self.conv_q = nn.Conv1d(channels, channels, 1)
            self.conv_k = nn.Conv1d(channels, channels, 1)
            self.conv_v = nn.Conv1d(channels, channels, 1)
            self.conv_o = nn.Conv1d(channels, out_channels, 1)
            self.drop = nn.Dropout(p_dropout)
            if window_size is not None:
                rel_stddev = self.k_channels**-0.5
                self.emb_rel_k = nn.Parameter(torch.randn(1, window_size * 2 + 1, self.k_channels) * rel_stddev)
                self.emb_rel_v = nn.Parameter(torch.randn(1, window_size * 2 + 1, self.k_channels) * rel_stddev)

        def forward(self, x, c, attn_mask=None):
            q = self.conv_q(x)
            k = self.conv_k(c)
            v = self.conv_v(c)
            b, d, t_s = k.size()
            t_t = q.size(2)
            query = q.view(b, self.n_heads, self.k_channels, t_t).transpose(2, 3)
            key = k.view(b, self.n_heads, self.k_channels, t_s).transpose(2, 3)
            value = v.view(b, self.n_heads, self.k_channels, t_s).transpose(2, 3)

            scores = torch.matmul(query / math.sqrt(self.k_channels), key.transpose(-2, -1))
            if self.window_size is not None:
                key_rel = self._get_relative_embeddings(self.emb_rel_k, t_s)
                rel_logits = torch.matmul(query / math.sqrt(self.k_channels), key_rel.unsqueeze(0).transpose(-2, -1))
                scores = scores + self._relative_position_to_absolute_position(rel_logits)
            if attn_mask is not None:
                scores = scores.masked_fill(attn_mask == 0, -1e4)
            p_attn = self.drop(F.softmax(scores, dim=-1))
            output = torch.matmul(p_attn, value)
            if self.window_size is not None:
                rel_weights = self._absolute_position_to_relative_position(p_attn)
                val_rel = self._get_relative_embeddings(self.emb_rel_v, t_s)
                output = output + torch.matmul(rel_weights, val_rel.unsqueeze(0))
            output = output.transpose(2, 3).contiguous().view(b, d, t_t)
            return self.conv_o(output)

        def _get_relative_embeddings(self, rel_emb, length):
            pad_len = max(length - (self.window_size + 1), 0)
            slice_start = max((self.window_size + 1) - length, 0)
            slice_end = slice_start + 2 * length - 1
            if pad_len > 0:
                padded = F.pad(rel_emb, [0, 0, pad_len, pad_len, 0, 0])
            else:
                padded = rel_emb
            return padded[:, slice_start:slice_end]

        def _relative_position_to_absolute_position(self, x):
            batch, heads, length, _ = x.size()
            x = F.pad(x, [0, 1, 0, 0, 0, 0, 0, 0])
            x_flat = x.view(batch, heads, length * 2 * length)
            x_flat = F.pad(x_flat, [0, length - 1, 0, 0, 0, 0])
            x_final = x_flat.view(batch, heads, length + 1, 2 * length - 1)[:, :, :length, length - 1 :]
            return x_final

        def _absolute_position_to_relative_position(self, x):
            batch, heads, length, _ = x.size()
            x = F.pad(x, [0, length - 1, 0, 0, 0, 0, 0, 0])
            x_flat = x.view(batch, heads, length * length + length * (length - 1))
            x_flat = F.pad(x_flat, [length, 0, 0, 0, 0, 0])
            x_final = x_flat.view(batch, heads, length, 2 * length)[:, :, :, 1:]
            return x_final

    class FFN(nn.Module):
        def __init__(self, in_channels, out_channels, filter_channels, kernel_size, p_dropout=0.0):
            super().__init__()
            self.kernel_size = kernel_size
            self.conv_1 = nn.Conv1d(in_channels, filter_channels, kernel_size)
            self.conv_2 = nn.Conv1d(filter_channels, out_channels, kernel_size)
            self.drop = nn.Dropout(p_dropout)

        def forward(self, x, x_mask):
            pad = (self.kernel_size - 1) // 2
            x = self.conv_1(F.pad(x * x_mask, [pad, pad]))
            x = torch.relu(x)
            x = self.drop(x)
            x = self.conv_2(F.pad(x * x_mask, [pad, pad]))
            return x * x_mask

    class Encoder(nn.Module):
        def __init__(self, hidden_channels, filter_channels, n_heads, n_layers, kernel_size=1, p_dropout=0.0, window_size=10):
            super().__init__()
            self.n_layers = n_layers
            self.drop = nn.Dropout(p_dropout)
            self.attn_layers = nn.ModuleList()
            self.norm_layers_1 = nn.ModuleList()
            self.ffn_layers = nn.ModuleList()
            self.norm_layers_2 = nn.ModuleList()
            for _ in range(n_layers):
                self.attn_layers.append(MultiHeadAttention(hidden_channels, hidden_channels, n_heads, p_dropout, window_size))
                self.norm_layers_1.append(LayerNorm(hidden_channels))
                self.ffn_layers.append(FFN(hidden_channels, hidden_channels, filter_channels, kernel_size, p_dropout))
                self.norm_layers_2.append(LayerNorm(hidden_channels))

        def forward(self, x, x_mask):
            attn_mask = x_mask.unsqueeze(2) * x_mask.unsqueeze(-1)
            x = x * x_mask
            for i in range(self.n_layers):
                y = self.attn_layers[i](x, x, attn_mask)
                y = self.drop(y)
                x = self.norm_layers_1[i](x + y)
                y = self.ffn_layers[i](x, x_mask)
                y = self.drop(y)
                x = self.norm_layers_2[i](x + y)
            return x * x_mask

    class TextEncoder(nn.Module):
        def __init__(self, in_channels, out_channels, hidden_channels, filter_channels, n_heads, n_layers, kernel_size, p_dropout, f0=True):
            super().__init__()
            self.out_channels = out_channels
            self.hidden_channels = hidden_channels
            self.emb_phone = nn.Linear(in_channels, hidden_channels)
            self.lrelu = nn.LeakyReLU(0.1, inplace=True)
            self.emb_pitch = nn.Embedding(256, hidden_channels) if f0 else None
            self.encoder = Encoder(hidden_channels, filter_channels, n_heads, n_layers, kernel_size, p_dropout)
            self.proj = nn.Conv1d(hidden_channels, out_channels * 2, 1)

        def forward(self, phone, pitch, lengths):
            if pitch is None or self.emb_pitch is None:
                x = self.emb_phone(phone)
            else:
                x = self.emb_phone(phone) + self.emb_pitch(pitch)
            x = x * math.sqrt(self.hidden_channels)
            x = self.lrelu(x).transpose(1, -1)
            x_mask = sequence_mask(lengths, x.size(2)).unsqueeze(1).to(x.dtype)
            x = self.encoder(x * x_mask, x_mask)
            stats = self.proj(x) * x_mask
            m, logs = torch.split(stats, self.out_channels, dim=1)
            return m, logs, x_mask

    class WN(nn.Module):
        def __init__(self, hidden_channels, kernel_size, dilation_rate, n_layers, gin_channels=0, p_dropout=0.0):
            super().__init__()
            self.hidden_channels = hidden_channels
            self.n_layers = n_layers
            self.gin_channels = gin_channels
            self.in_layers = nn.ModuleList()
            self.res_skip_layers = nn.ModuleList()
            self.drop = nn.Dropout(p_dropout)
            if gin_channels != 0:
                self.cond_layer = weight_norm(nn.Conv1d(gin_channels, 2 * hidden_channels * n_layers, 1))
            for i in range(n_layers):
                dilation = dilation_rate**i
                padding = int((kernel_size * dilation - dilation) / 2)
                self.in_layers.append(weight_norm(nn.Conv1d(hidden_channels, 2 * hidden_channels, kernel_size, dilation=dilation, padding=padding)))
                res_skip_channels = hidden_channels if i == n_layers - 1 else 2 * hidden_channels
                self.res_skip_layers.append(weight_norm(nn.Conv1d(hidden_channels, res_skip_channels, 1)))

        def forward(self, x, x_mask, g=None):
            output = torch.zeros_like(x)
            n_channels_tensor = torch.IntTensor([self.hidden_channels])
            if g is not None:
                g = self.cond_layer(g)
            for i in range(self.n_layers):
                x_in = self.in_layers[i](x)
                if g is not None:
                    cond_offset = i * 2 * self.hidden_channels
                    g_l = g[:, cond_offset : cond_offset + 2 * self.hidden_channels, :]
                else:
                    g_l = torch.zeros_like(x_in)
                acts = fused_add_tanh_sigmoid_multiply(x_in, g_l, n_channels_tensor)
                acts = self.drop(acts)
                res_skip_acts = self.res_skip_layers[i](acts)
                if i < self.n_layers - 1:
                    x = (x + res_skip_acts[:, : self.hidden_channels, :]) * x_mask
                    output = output + res_skip_acts[:, self.hidden_channels :, :]
                else:
                    output = output + res_skip_acts
            return output * x_mask

    class ResidualCouplingLayer(nn.Module):
        def __init__(self, channels, hidden_channels, kernel_size, dilation_rate, n_layers, gin_channels=0):
            super().__init__()
            self.half_channels = channels // 2
            self.pre = nn.Conv1d(self.half_channels, hidden_channels, 1)
            self.enc = WN(hidden_channels, kernel_size, dilation_rate, n_layers, gin_channels=gin_channels)
            self.post = nn.Conv1d(hidden_channels, self.half_channels, 1)

        def forward(self, x, x_mask, g=None, reverse=False):
            x0, x1 = torch.split(x, [self.half_channels, self.half_channels], dim=1)
            h = self.pre(x0) * x_mask
            h = self.enc(h, x_mask, g=g)
            m = self.post(h) * x_mask
            x1 = (x1 - m) * x_mask if reverse else (x1 + m) * x_mask
            return torch.cat([x0, x1], dim=1)

    class Flip(nn.Module):
        def forward(self, x, *args, reverse=False, **kwargs):
            return torch.flip(x, [1])

    class ResidualCouplingBlock(nn.Module):
        def __init__(self, channels, hidden_channels, kernel_size, dilation_rate, n_layers, n_flows=4, gin_channels=0):
            super().__init__()
            self.flows = nn.ModuleList()
            for _ in range(n_flows):
                self.flows.append(ResidualCouplingLayer(channels, hidden_channels, kernel_size, dilation_rate, n_layers, gin_channels=gin_channels))
                self.flows.append(Flip())

        def forward(self, x, x_mask, g=None, reverse=False):
            flows = reversed(self.flows) if reverse else self.flows
            for flow in flows:
                x = flow(x, x_mask, g=g, reverse=reverse)
            return x

    class ResBlock1(nn.Module):
        def __init__(self, channels, kernel_size=3, dilation=(1, 3, 5)):
            super().__init__()
            self.convs1 = nn.ModuleList(
                [weight_norm(nn.Conv1d(channels, channels, kernel_size, 1, dilation=d, padding=get_padding(kernel_size, d))) for d in dilation]
            )
            self.convs2 = nn.ModuleList(
                [weight_norm(nn.Conv1d(channels, channels, kernel_size, 1, dilation=1, padding=get_padding(kernel_size, 1))) for _ in dilation]
            )

        def forward(self, x):
            for c1, c2 in zip(self.convs1, self.convs2):
                xt = F.leaky_relu(x, LRELU_SLOPE)
                xt = c1(xt)
                xt = F.leaky_relu(xt, LRELU_SLOPE)
                xt = c2(xt)
                x = xt + x
            return x

    class SineGen(nn.Module):
        def __init__(self, samp_rate, harmonic_num=0, sine_amp=0.1, noise_std=0.003, voiced_threshold=0):
            super().__init__()
            self.sine_amp = sine_amp
            self.noise_std = noise_std
            self.harmonic_num = harmonic_num
            self.dim = harmonic_num + 1
            self.sampling_rate = samp_rate
            self.voiced_threshold = voiced_threshold

        def forward(self, f0, upp):
            with torch.no_grad():
                f0 = f0[:, None].transpose(1, 2)
                f0_buf = torch.zeros(f0.shape[0], f0.shape[1], self.dim, device=f0.device)
                f0_buf[:, :, 0] = f0[:, :, 0]
                for idx in range(self.harmonic_num):
                    f0_buf[:, :, idx + 1] = f0_buf[:, :, 0] * (idx + 2)
                rad_values = (f0_buf / self.sampling_rate) % 1
                rand_ini = torch.rand(f0_buf.shape[0], f0_buf.shape[2], device=f0.device)
                rand_ini[:, 0] = 0
                rad_values[:, 0, :] = rad_values[:, 0, :] + rand_ini
                tmp_over_one = torch.cumsum(rad_values, 1) % 1
                tmp_over_one_idx = (tmp_over_one[:, 1:, :] - tmp_over_one[:, :-1, :]) < 0
                cumsum_shift = torch.zeros_like(rad_values)
                cumsum_shift[:, 1:, :] = tmp_over_one_idx * -1.0
                rad_values = F.interpolate(rad_values.transpose(2, 1), scale_factor=float(upp), mode="linear", align_corners=False).transpose(2, 1)
                phase = torch.cumsum(rad_values, dim=1) * 2 * math.pi
                sine_waves = torch.sin(phase) * self.sine_amp
                uv = (f0 > self.voiced_threshold).float()
                uv = F.interpolate(uv.transpose(2, 1), scale_factor=float(upp), mode="nearest").transpose(2, 1)
                noise_amp = uv * self.noise_std + (1 - uv) * self.sine_amp / 3
                noise = noise_amp * torch.randn_like(sine_waves)
                return sine_waves * uv + noise

    class SourceModuleHnNSF(nn.Module):
        def __init__(self, sampling_rate, harmonic_num=0, sine_amp=0.1, add_noise_std=0.003, voiced_threshold=0):
            super().__init__()
            self.l_sin_gen = SineGen(sampling_rate, harmonic_num, sine_amp, add_noise_std, voiced_threshold)
            self.l_linear = nn.Linear(harmonic_num + 1, 1)
            self.l_tanh = nn.Tanh()

        def forward(self, x, upp=1):
            sine_wavs = self.l_sin_gen(x, upp)
            return self.l_tanh(self.l_linear(sine_wavs))

    class GeneratorNSF(nn.Module):
        def __init__(self, initial_channel, resblock_kernel_sizes, resblock_dilation_sizes, upsample_rates, upsample_initial_channel, upsample_kernel_sizes, gin_channels, sr):
            super().__init__()
            self.num_kernels = len(resblock_kernel_sizes)
            self.num_upsamples = len(upsample_rates)
            self.f0_upsamp = nn.Upsample(scale_factor=math.prod(upsample_rates))
            self.m_source = SourceModuleHnNSF(sampling_rate=sr, harmonic_num=0)
            self.noise_convs = nn.ModuleList()
            self.conv_pre = nn.Conv1d(initial_channel, upsample_initial_channel, 7, 1, padding=3)
            self.ups = nn.ModuleList()
            for i, (u, k) in enumerate(zip(upsample_rates, upsample_kernel_sizes)):
                c_cur = upsample_initial_channel // (2 ** (i + 1))
                self.ups.append(weight_norm(nn.ConvTranspose1d(upsample_initial_channel // (2**i), c_cur, k, u, padding=(k - u) // 2)))
                if i + 1 < len(upsample_rates):
                    stride_f0 = math.prod(upsample_rates[i + 1 :])
                    self.noise_convs.append(nn.Conv1d(1, c_cur, kernel_size=stride_f0 * 2, stride=stride_f0, padding=stride_f0 // 2))
                else:
                    self.noise_convs.append(nn.Conv1d(1, c_cur, kernel_size=1))
            self.resblocks = nn.ModuleList()
            for i in range(len(self.ups)):
                ch = upsample_initial_channel // (2 ** (i + 1))
                for k, d in zip(resblock_kernel_sizes, resblock_dilation_sizes):
                    self.resblocks.append(ResBlock1(ch, k, d))
            self.conv_post = nn.Conv1d(ch, 1, 7, 1, padding=3, bias=False)
            self.upp = math.prod(upsample_rates)
            if gin_channels != 0:
                self.cond = nn.Conv1d(gin_channels, upsample_initial_channel, 1)

        def forward(self, x, f0, g=None):
            har_source = self.m_source(f0, self.upp).transpose(1, 2)
            x = self.conv_pre(x)
            if g is not None:
                x = x + self.cond(g)
            for i in range(self.num_upsamples):
                x = F.leaky_relu(x, LRELU_SLOPE)
                x = self.ups[i](x)
                x_source = self.noise_convs[i](har_source)
                x = x + x_source
                xs = None
                for j in range(self.num_kernels):
                    out = self.resblocks[i * self.num_kernels + j](x)
                    xs = out if xs is None else xs + out
                x = xs / self.num_kernels
            x = F.leaky_relu(x)
            x = self.conv_post(x)
            return torch.tanh(x)

    class RVCSynthesizer(nn.Module):
        def __init__(self, cfg: list[Any], in_channels: int, sr: int, has_f0: bool = True):
            super().__init__()
            (
                spec_channels,
                segment_size,
                inter_channels,
                hidden_channels,
                filter_channels,
                n_heads,
                n_layers,
                kernel_size,
                p_dropout,
                resblock,
                resblock_kernel_sizes,
                resblock_dilation_sizes,
                upsample_rates,
                upsample_initial_channel,
                upsample_kernel_sizes,
                spk_embed_dim,
                gin_channels,
                _sr,
            ) = cfg[:18]
            self.enc_p = TextEncoder(in_channels, inter_channels, hidden_channels, filter_channels, n_heads, n_layers, kernel_size, p_dropout, f0=has_f0)
            self.dec = GeneratorNSF(inter_channels, resblock_kernel_sizes, resblock_dilation_sizes, upsample_rates, upsample_initial_channel, upsample_kernel_sizes, gin_channels, sr)
            self.flow = ResidualCouplingBlock(inter_channels, hidden_channels, 5, 1, 3, gin_channels=gin_channels)
            self.emb_g = nn.Embedding(spk_embed_dim, gin_channels)

        def infer(self, phone, phone_lengths, pitch, nsff0, sid):
            g = self.emb_g(sid).unsqueeze(-1)
            m_p, logs_p, x_mask = self.enc_p(phone, pitch, phone_lengths)
            z_p = (m_p + torch.exp(logs_p) * torch.randn_like(m_p) * 0.66666) * x_mask
            z = self.flow(z_p, x_mask, g=g, reverse=True)
            o = self.dec(z * x_mask, nsff0, g=g)
            return o

    cfg = list(checkpoint["config"])
    version = checkpoint.get("version", "v2")
    in_channels = 768 if str(version) == "v2" else 256
    sr = int(cfg[-1]) if len(cfg) >= 18 else 40000
    has_f0 = bool(checkpoint.get("f0", 1))

    # Map legacy weight_norm parameter names (weight_g/weight_v -> parametrizations.weight.original0/1)
    raw_state = checkpoint["weight"]
    mapped_state = {}
    for k, v in raw_state.items():
        if k.startswith("enc_q."):
            continue
        if k.endswith(".weight_g"):
            mapped_state[k[:-9] + ".parametrizations.weight.original0"] = v
        elif k.endswith(".weight_v"):
            mapped_state[k[:-9] + ".parametrizations.weight.original1"] = v
        else:
            mapped_state[k] = v

    model = RVCSynthesizer(cfg, in_channels=in_channels, sr=sr, has_f0=has_f0)
    model.load_state_dict(mapped_state, strict=False)
    model.eval().to(device)
    return model, sr, str(version), has_f0
