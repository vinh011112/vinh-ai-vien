@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist venv (echo Hay chep file nay vao cung thu muc voi 0_cai_dat.bat roi chay lai. & pause & exit /b 1)
for %%f in (chung.py tai_video.py dang_youtube.py) do (
  curl -fsSL -o "%%f.moi" "https://raw.githubusercontent.com/vinh011112/vinh-ai-vien/claude/brave-dijkstra-x91cac/studio-3d/bot/%%f" && move /y "%%f.moi" "%%f" >nul && echo Da cap nhat %%f || echo LOI: khong cap nhat duoc %%f
)
pause
