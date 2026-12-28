@echo off
chcp 65001 >nul
cd /d "%~dp0"
schtasks /Create /F /SC DAILY /ST 20:00 /TN "CamchaDaily" /TR "\"%~dp0chay_ngam.bat\""
echo Bot se tu chay luc 20:00 moi ngay khi may dang bat. De huy: schtasks /Delete /TN CamchaDaily
pause
