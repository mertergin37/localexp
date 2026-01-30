@echo off
echo 🚀 LocalExp Quick Deployment
echo.

echo Hangi platformda yayınlamak istiyorsunuz?
echo.
echo 1. GitHub Pages (Ücretsiz - Frontend only)
echo 2. Vercel (Ücretsiz - Full Stack)
echo 3. Netlify (Ücretsiz - Frontend + Functions)
echo 4. Railway (Ücretsiz - Full Stack)
echo 5. Manual ZIP Export
echo.

set /p choice="Seçiminizi yapın (1-5): "

if "%choice%"=="1" goto github
if "%choice%"=="2" goto vercel
if "%choice%"=="3" goto netlify
if "%choice%"=="4" goto railway
if "%choice%"=="5" goto export
goto invalid

:github
echo.
echo 📁 GitHub Pages için hazırlanıyor...
echo.
echo Adımlar:
echo 1. GitHub'da yeni repository oluşturun
echo 2. Aşağıdaki komutları çalıştırın:
echo.
echo git init
echo git add .
echo git commit -m "LocalExp v2.0 - Production Ready"
echo git branch -M main
echo git remote add origin https://github.com/USERNAME/localexp.git
echo git push -u origin main
echo.
echo 3. Repository Settings → Pages → Source: main branch
echo.
goto end

:vercel
echo.
echo ⚡ Vercel deployment başlatılıyor...
npm install -g vercel
vercel login
vercel --prod
echo.
echo ✅ Vercel deployment tamamlandı!
goto end

:netlify
echo.
echo 🌐 Netlify deployment başlatılıyor...
npm install -g netlify-cli
netlify login
netlify deploy --prod
echo.
echo ✅ Netlify deployment tamamlandı!
goto end

:railway
echo.
echo 🚂 Railway deployment başlatılıyor...
npm install -g @railway/cli
railway login
railway up
echo.
echo ✅ Railway deployment tamamlandı!
goto end

:export
echo.
echo 📦 Manual export hazırlanıyor...
mkdir localexp-production
xcopy *.html localexp-production\ /Y
xcopy *.css localexp-production\ /Y
xcopy *.js localexp-production\ /Y
xcopy *.png localexp-production\ /Y
xcopy *.json localexp-production\ /Y
xcopy *.xml localexp-production\ /Y
xcopy *.txt localexp-production\ /Y
echo.
echo ✅ Production dosyları 'localexp-production' klasörüne kopyalandı!
echo Bu klasörü web hosting servisinize yükleyebilirsiniz.
goto end

:invalid
echo.
echo ❌ Geçersiz seçim! Lütfen 1-5 arası bir sayı girin.
goto end

:end
echo.
echo 🎉 LocalExp deployment işlemi tamamlandı!
pause