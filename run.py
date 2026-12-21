"""KoeForge Studio launcher with port-in-use guard and optional Public API tunnel."""

from __future__ import annotations

import argparse
import json
import os
import socket
import threading
import time
import urllib.request
import webbrowser

import uvicorn

from koeforge.config import ensure_directories, load_settings
from koeforge.tunnel import tunnel_manager


def _is_port_in_use(host: str, port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(0.4)
        return sock.connect_ex((host, port)) == 0


def _is_koeforge_running(host: str, port: int) -> bool:
    try:
        with urllib.request.urlopen(f"http://{host}:{port}/api/health", timeout=1.0) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data.get("status") == "ok" and "rvc" in data
    except Exception:
        return False


def _pick_free_port(host: str, start_port: int, max_tries: int = 20) -> int:
    for offset in range(max_tries):
        candidate = start_port + offset
        if not _is_port_in_use(host, candidate):
            return candidate
    raise RuntimeError(f"No free port found near {start_port}.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Run KoeForge Voice Studio.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=7860, help="Bind port (default: 7860)")
    parser.add_argument("--no-browser", action="store_true", help="Do not auto-open browser")
    parser.add_argument("--public", action="store_true", help="Start Cloudflare Quick Tunnel for external /v1/* API access")
    args = parser.parse_args()

    ensure_directories()
    port = args.port

    if _is_port_in_use(args.host, port):
        if _is_koeforge_running(args.host, port):
            url = f"http://{args.host}:{port}"
            print(f"\n  KoeForge Studio is already running at {url}")
            if args.public:
                print("  Tip: Open the 'Colab & API' tab in the Studio UI to start/copy the Public Tunnel.")
            if not args.no_browser:
                webbrowser.open(url)
            return
        new_port = _pick_free_port(args.host, port + 1)
        print(f"\n  Port {port} is busy (another app). Switching KoeForge to port {new_port}...")
        port = new_port

    os.environ["KOEFORGE_PORT"] = str(port)
    url = f"http://{args.host}:{port}"

    if args.public:
        def _start_public_tunnel() -> None:
            time.sleep(1.5)
            try:
                settings = load_settings()
                st = tunnel_manager.start(port=port)
                print("\n  ============================================================")
                print("  [PUBLIC API ACTIVE — Only /v1/* endpoints are exposed]")
                print(f"  Public Base URL : {st['api_base_url']}")
                print(f"  Secret API Key  : {settings['public_api_key']}")
                print("  ============================================================\n")
            except Exception as exc:
                print(f"\n  [Public Tunnel Error] {exc}\n")

        threading.Thread(target=_start_public_tunnel, daemon=True).start()

    if not args.no_browser:
        def _open() -> None:
            time.sleep(1.2)
            webbrowser.open(url)

        threading.Thread(target=_open, daemon=True).start()

    print(f"\n  KoeForge Studio running at {url}")
    print(f"  OpenAI-compatible Local API: {url}/v1/audio/speech\n")
    uvicorn.run("koeforge.server:app", host=args.host, port=port, log_level="info")


if __name__ == "__main__":
    main()
