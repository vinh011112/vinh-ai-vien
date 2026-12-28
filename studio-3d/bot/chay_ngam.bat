@echo off
chcp 65001 >nul
cd /d "%~dp0"
venv\Scripts\python tai_video.py >> nhat_ky.txt 2>&1
venv\Scripts\python dang_youtube.py <nul >> nhat_ky.txt 2>&1
