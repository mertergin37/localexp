#!/bin/bash

echo "🚀 LocalExp Backend Başlatılıyor..."
echo ""

# Node.js kontrolü
if ! command -v node &> /dev/null; then
    echo "❌ Node.js bulunamadı!"
    echo "📝 Node.js'i yükleyin: https://nodejs.org"
    exit 1
fi

# package.json kontrolü
if [ ! -f "package.json" ]; then
    echo "❌ package.json bulunamadı!"
    echo "📝 Doğru klasörde olduğunuzdan emin olun"
    exit 1
fi

# node_modules kontrolü
if [ ! -d "node_modules" ]; then
    echo "📦 Bağımlılıklar yükleniyor..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Bağımlılık yükleme hatası!"
        exit 1
    fi
    echo "✅ Bağımlılıklar yüklendi!"
    echo ""
fi

echo "🌟 LocalExp API başlatılıyor..."
echo "📍 URL: http://localhost:3000"
echo "🔍 Health Check: http://localhost:3000/api/health"
echo ""
echo "⚠️  Kapatmak için Ctrl+C basın"
echo ""

# Server başlat
node server.js