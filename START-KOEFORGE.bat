@echo off
title KoeForge Voice Studio
cd /d "%~dp0"

set "HF_HOME=%~dp0.cache\hf"
set "TORCH_HOME=%~dp0.cache\torch"
set "PIP_CACHE_DIR=%~dp0.cache\pip"

if not exist ".venv\Scripts\python.exe" (
    echo [KoeForge] Creating local Python environment...
    py -m venv .venv
    if errorlevel 1 (
        echo [ERROR] Python 3.10+ not found. Install Python first.
        pause
        exit /b 1
    )
    echo [KoeForge] Installing core dependencies...
    .venv\Scripts\pip.exe install --no-cache-dir -r requirements.txt
)

echo [KoeForge] Launching studio on http://127.0.0.1:7860 ...
.venv\Scripts\python.exe run.py
pause
