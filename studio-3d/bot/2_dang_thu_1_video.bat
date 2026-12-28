@echo off
chcp 65001 >nul
cd /d "%~dp0"
venv\Scripts\python tai_video.py
venv\Scripts\python dang_youtube.py --thu
pause
