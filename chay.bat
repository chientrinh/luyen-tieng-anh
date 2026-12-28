@echo off
title Luyen nghe noi - DONG CUA SO NAY DE TAT
cd /d "%~dp0"
where python >nul 2>nul || (echo Khong tim thay Python tren may. & pause & exit /b 1)
echo Trang dang chay tai http://127.0.0.1:8765/
echo Giu cua so nay mo trong luc hoc. Dong cua so de tat.
start "" /b cmd /c "ping -n 2 127.0.0.1 >nul & start http://127.0.0.1:8765/"
python -m http.server 8765 --bind 127.0.0.1 >nul 2>nul
echo Khong chay duoc may chu. Co the cong 8765 dang bi chuong trinh khac dung.
pause
