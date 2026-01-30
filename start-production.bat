@echo off
echo 🚀 LocalExp Production Başlatılıyor...
echo.

echo 📊 Backend başlatılıyor...
start "LocalExp Backend" cmd /k "node server.js"

timeout /t 3 /nobreak >nul

echo 🌐 Frontend açılıyor...
start index.html

echo.
echo ✅ LocalExp Production başarıyla başlatıldı!
echo 📱 Frontend: index.html
echo 🔧 Backend: http://localhost:3000
echo.
pause