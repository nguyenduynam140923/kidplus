@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =========================================
echo   CAP NHAT KIDPLUS LEN GITHUB PAGES
echo =========================================
git add -A
set /p MSG="Nhap ghi chu cap nhat (hoac nhan Enter de dung mac dinh): "
if "%MSG%"=="" set MSG=Cap nhat tro choi va noi dung KIDPlus
git commit -m "%MSG%"
git push -u origin main
echo.
echo XONG! Doi khoang 1-2 phut roi tai lai trang web GitHub Pages nhe!
pause
