@echo off
title KoeForge - Install Optional Local RVC Engine
cd /d "%~dp0"

set "HF_HOME=%~dp0.cache\hf"
set "TORCH_HOME=%~dp0.cache\torch"
set "PIP_CACHE_DIR=%~dp0.cache\pip"

if not exist ".venv\Scripts\python.exe" (
    echo [ERROR] Run START-KOEFORGE.bat once first to create .venv.
    pause
    exit /b 1
)

echo ========================================================
echo  KoeForge Local RVC Engine Installer (CPU or NVIDIA GPU)
echo ========================================================
echo  [1] CPU-only (Recommended for Ryzen/Intel without NVIDIA GPU, ~250 MB)
echo  [2] NVIDIA CUDA 12.4 (Fastest if you have RTX/GTX GPU, ~2.5 GB)
echo.
set /p CHOICE="Select mode (1 or 2): "

if "%CHOICE%"=="2" (
    echo [KoeForge] Installing PyTorch CUDA 12.4 + RVC runtime...
    .venv\Scripts\pip.exe install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cu124
) else (
    echo [KoeForge] Installing PyTorch CPU + RVC runtime...
    .venv\Scripts\pip.exe install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu
)

.venv\Scripts\pip.exe install --no-cache-dir -r requirements-rvc.txt
if errorlevel 1 (
    echo [ERROR] Failed installing Local RVC requirements.
    pause
    exit /b 1
)
echo [KoeForge] Installing optional faiss-cpu (.index support, skipped automatically if unavailable for your Python version)...
.venv\Scripts\pip.exe install --no-cache-dir faiss-cpu 2>nul || echo [Info] faiss-cpu not available for this Python version; Local RVC still works fully using .pth models.
echo.
echo [Done] Local RVC engine installed! Restart START-KOEFORGE.bat to use .pth character models offline.
pause
