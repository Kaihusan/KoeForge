"""KoeForge Studio launcher."""

from __future__ import annotations

import argparse
import threading
import time
import webbrowser

import uvicorn

from koeforge.config import ensure_directories


def main() -> None:
    parser = argparse.ArgumentParser(description="Run KoeForge Voice Studio.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=7860, help="Bind port (default: 7860)")
    parser.add_argument("--no-browser", action="store_true", help="Do not auto-open browser")
    args = parser.parse_args()

    ensure_directories()
    url = f"http://{args.host}:{args.port}"

    if not args.no_browser:
        def _open() -> None:
            time.sleep(1.2)
            webbrowser.open(url)

        threading.Thread(target=_open, daemon=True).start()

    print(f"\n  KoeForge Studio running at {url}")
    print(f"  OpenAI-compatible TTS API: {url}/v1/audio/speech\n")
    uvicorn.run("koeforge.server:app", host=args.host, port=args.port, log_level="info")


if __name__ == "__main__":
    main()
