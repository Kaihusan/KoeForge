@echo off
title KoeForge Studio + Public API Tunnel
cd /d "%~dp0"

set "HF_HOME=%~dp0.cache\hf"
set "TORCH_HOME=%~dp0.cache\torch"
set "PIP_CACHE_DIR=%~dp0.cache\pip"

if not exist ".venv\Scripts\python.exe" (
    echo [ERROR] Run START-KOEFORGE.bat once first to create .venv.
    pause
    exit /b 1
)

if not exist ".cache\bin\cloudflared.exe" (
    where cloudflared >nul 2>nul
    if errorlevel 1 (
        echo [KoeForge] Downloading official Cloudflare Tunnel client (cloudflared) to .cache\bin\ ...
        if not exist ".cache\bin" mkdir ".cache\bin"
        powershell -NoProfile -Command "Invoke-WebRequest -Uri 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe' -OutFile '.cache\bin\cloudflared.exe'"
    )
)

echo [KoeForge] Launching studio + secured Public /v1/* API Tunnel...
.venv\Scripts\python.exe run.py --public
pause
