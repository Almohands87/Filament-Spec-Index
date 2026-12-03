@echo off
setlocal
cd /d "%~dp0"
python --version >nul 2>&1
if errorlevel 1 goto trylauncher
python Start_TensileBench.py
if errorlevel 1 pause
exit /b
:trylauncher
py -3 --version >nul 2>&1
if errorlevel 1 goto missing
py -3 Start_TensileBench.py
if errorlevel 1 pause
exit /b
:missing
echo Install Python 3, then reopen this launcher.
pause
