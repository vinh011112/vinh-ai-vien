@echo off
chcp 65001 >nul
cd /d "%~dp0"
where py >nul 2>nul || (echo Chua co Python. Cai tai python.org roi chay lai. & pause & exit /b 1)
py -3 -m venv venv || (pause & exit /b 1)
venv\Scripts\python -m pip install playwright || (pause & exit /b 1)
echo Cai dat xong.
pause
