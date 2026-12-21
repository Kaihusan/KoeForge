"""Managed Cloudflare Quick Tunnel for exposing KoeForge /v1/* API externally."""

from __future__ import annotations

import atexit
import re
import shutil
import subprocess
import threading
import time
from pathlib import Path
from typing import Any

from .config import BIN_DIR

_TUNNEL_URL_RE = re.compile(r"https://[a-zA-Z0-9-]+\.trycloudflare\.com")


def find_cloudflared() -> str | None:
    """Locate cloudflared in local .cache/bin first, then system PATH."""
    for candidate in (BIN_DIR / "cloudflared.exe", BIN_DIR / "cloudflared"):
        if candidate.exists():
            return str(candidate)
    return shutil.which("cloudflared")


class TunnelManager:
    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._proc: subprocess.Popen[str] | None = None
        self._url: str = ""
        self._error: str = ""
        self._port: int = 7860

    def status(self) -> dict[str, Any]:
        with self._lock:
            running = self._proc is not None and self._proc.poll() is None
            if not running and self._proc is not None:
                self._proc = None
                self._url = ""
            url = self._url if running else ""
            return {
                "cloudflared_installed": bool(find_cloudflared()),
                "running": running,
                "public_url": url,
                "api_base_url": f"{url}/v1" if url else "",
                "port": self._port,
                "error": self._error,
            }

    def start(self, port: int = 7860, timeout_sec: float = 20.0) -> dict[str, Any]:
        exe = find_cloudflared()
        if not exe:
            raise RuntimeError(
                "cloudflared binary not found. Place cloudflared.exe in .cache/bin/ or install cloudflared in PATH."
            )

        with self._lock:
            if self._proc is not None and self._proc.poll() is None and self._url:
                return self.status()

            self._stop_unlocked()
            self._port = int(port)
            self._url = ""
            self._error = ""

            cmd = [
                exe,
                "tunnel",
                "--url",
                f"http://127.0.0.1:{self._port}",
                "--no-autoupdate",
            ]
            self._proc = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
            proc = self._proc

        found_event = threading.Event()

        def _watch_stderr() -> None:
            if not proc.stderr:
                return
            for line in proc.stderr:
                m = _TUNNEL_URL_RE.search(line)
                if m:
                    with self._lock:
                        self._url = m.group(0)
                    found_event.set()
                elif "ERR" in line or "failed" in line.lower():
                    with self._lock:
                        if not self._url:
                            self._error = line.strip()[-200:]

        threading.Thread(target=_watch_stderr, daemon=True).start()

        deadline = time.monotonic() + timeout_sec
        while time.monotonic() < deadline:
            if found_event.wait(timeout=0.25):
                return self.status()
            if proc.poll() is not None:
                break

        st = self.status()
        if not st["public_url"]:
            self.stop()
            raise RuntimeError(st["error"] or "Timed out waiting for Cloudflare Quick Tunnel URL.")
        return st

    def _stop_unlocked(self) -> None:
        if self._proc is not None:
            try:
                self._proc.terminate()
                self._proc.wait(timeout=3.0)
            except Exception:
                try:
                    self._proc.kill()
                except Exception:
                    pass
            self._proc = None
        self._url = ""

    def stop(self) -> dict[str, Any]:
        with self._lock:
            self._stop_unlocked()
            self._error = ""
        return self.status()


tunnel_manager = TunnelManager()
atexit.register(tunnel_manager.stop)
