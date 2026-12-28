@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist venv if exist "%USERPROFILE%\Downloads\CamchaBot\CamchaBot\venv" cd /d "%USERPROFILE%\Downloads\CamchaBot\CamchaBot"
if not exist venv if exist "%USERPROFILE%\Downloads\CamchaBot\venv" cd /d "%USERPROFILE%\Downloads\CamchaBot"
if not exist venv (echo Khong tim thay thu muc bot. Chup man hinh nay gui Claude. & pause & exit /b 1)
for %%f in (chung.py tai_video.py dang_youtube.py config.json chay_ngam.bat 1_dang_nhap.bat 2_dang_thu_1_video.bat 3_chay_het.bat 4_tu_chay_moi_ngay.bat 5_lam_lai_tap_loi.bat) do (
  curl -fsSL -o "%%f.moi" "https://raw.githubusercontent.com/vinh011112/vinh-ai-vien/claude/brave-dijkstra-x91cac/studio-3d/bot/%%f" && move /y "%%f.moi" "%%f" >nul || (echo LOI: khong cap nhat duoc %%f & pause & exit /b 1)
)
echo Da cap nhat bot.
venv\Scripts\python tai_video.py
echo.
echo === Hen thu 1 video ===
venv\Scripts\python dang_youtube.py --thu
if errorlevel 1 (echo Bot bi loi, chup man hinh nay gui Claude. & pause & exit /b 1)
echo.
echo Mo YouTube Studio xem video vua hen dung ngay gio chua.
echo Dung thi bam phim bat ky de hen HET cac video con lai. Sai thi dong cua so nay.
pause
venv\Scripts\python dang_youtube.py --tu-chay
venv\Scripts\python dang_youtube.py
pause
