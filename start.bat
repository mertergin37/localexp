@echo off
echo 🚀 LocalExp Backend Başlatılıyor...
echo.

REM Node.js kontrolü
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js bulunamadı!
    echo 📝 Node.js'i yükleyin: https://nodejs.org
    pause
    exit /b 1
)

REM package.json kontrolü
if not exist package.json (
    echo ❌ package.json bulunamadı!
    echo 📝 Doğru klasörde olduğunuzdan emin olun
    pause
    exit /b 1
)

REM node_modules kontrolü
if not exist node_modules (
    echo 📦 Bağımlılıklar yükleniyor...
    npm install
    if errorlevel 1 (
        echo ❌ Bağımlılık yükleme hatası!
        pause
        exit /b 1
    )
    echo ✅ Bağımlılıklar yüklendi!
    echo.
)

echo 🌟 LocalExp API başlatılıyor...
echo 📍 URL: http://localhost:3000
echo 🔍 Health Check: http://localhost:3000/api/health
echo.
echo ⚠️  Kapatmak için Ctrl+C basın
echo.

REM Server başlat
node server.js