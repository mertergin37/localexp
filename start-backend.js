// LocalExp Backend Starter
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 LocalExp Backend Başlatılıyor...\n');

// package.json kontrolü
if (!fs.existsSync('package.json')) {
    console.error('❌ package.json bulunamadı!');
    console.log('📝 Önce şu komutu çalıştırın: npm init -y');
    process.exit(1);
}

// node_modules kontrolü
if (!fs.existsSync('node_modules')) {
    console.log('📦 Bağımlılıklar yükleniyor...');
    
    const install = spawn('npm', ['install'], { stdio: 'inherit' });
    
    install.on('close', (code) => {
        if (code === 0) {
            console.log('✅ Bağımlılıklar yüklendi!');
            startServer();
        } else {
            console.error('❌ Bağımlılık yükleme hatası!');
            process.exit(1);
        }
    });
} else {
    startServer();
}

function startServer() {
    console.log('🌟 LocalExp API başlatılıyor...\n');
    
    const server = spawn('node', ['server.js'], { stdio: 'inherit' });
    
    server.on('close', (code) => {
        console.log(`\n🛑 Server kapandı (kod: ${code})`);
    });
    
    server.on('error', (err) => {
        console.error('❌ Server hatası:', err);
    });
    
    // Graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n🛑 Server kapatılıyor...');
        server.kill('SIGINT');
        process.exit(0);
    });
}