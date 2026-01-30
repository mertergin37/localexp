@echo off
echo 🌐 LocalExp Frontend Başlatılıyor...
echo.

REM Python kontrolü
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python bulunamadı!
    echo 📝 Python'u yükleyin: https://python.org
    echo.
    echo 🔄 Alternatif: Node.js ile çalıştırın
    echo    npx serve . -p 8080
    pause
    exit /b 1
)

echo 🌟 Frontend server başlatılıyor...
echo 📍 URL: http://localhost:8080
echo 🏠 Ana Sayfa: http://localhost:8080/index.html
echo.
echo ⚠️  Kapatmak için Ctrl+C basın
echo.

REM Python HTTP server başlat
python -m http.server 8080