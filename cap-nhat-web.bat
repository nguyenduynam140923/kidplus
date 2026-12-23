@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Cap Nhat KIDPlus Len Web Tu Dong
echo ========================================================
echo   CAP NHAT KIDPLUS LEN WEB TU DONG (KHONG CAN GO GI)
echo   Web: https://nguyenduynam140923.github.io/kidplus/
echo ========================================================
echo.

git add -A
git diff --cached --quiet
if errorlevel 1 (
  for /f "tokens=1-4 delims=/:. " %%a in ("%date% %time%") do set TS=%%a-%%b-%%c_%%d
  echo [1/2] Dang luu cac thay doi moi...
  git commit -m "Cap nhat KIDPlus tu dong"
) else (
  echo [1/2] Khong co file moi can luu, chuyen sang kiem tra day len GitHub...
)

echo.
echo [2/2] Dang day len GitHub (nguyenduynam140923/kidplus)...
git ls-remote --exit-code --heads origin main >nul 2>&1
if errorlevel 1 (
  echo       ^(Lan dau tien day toan bo 6 goi du lieu ~455MB, vui long doi 2-4 phut...^)
  for /f "delims=" %%c in ('git rev-list --reverse main') do (
    echo       --^> Dang day goi commit %%c ...
    git push origin %%c:refs/heads/main
    if errorlevel 1 (
      echo.
      echo [LOI] Day that bai o goi %%c. Hay kiem tra mang hoac dang nhap lai roi bam chay lai file nay!
      pause
      exit /b 1
    )
  )
  git branch --set-upstream-to=origin/main main >nul 2>&1
) else (
  git push -u origin main
  if errorlevel 1 (
    echo.
    echo [LOI] Khong day duoc len GitHub. Hay kiem tra mang hoac dang nhap tai khoan nguyenduynam140923!
    pause
    exit /b 1
  )
)

echo.
echo ========================================================
echo   THANH CONG 100%%!
echo   Doi 1-2 phut roi mo link web:
echo   https://nguyenduynam140923.github.io/kidplus/
echo ========================================================
pause
