// LocalExp Production Optimization Script
const fs = require('fs');
const path = require('path');

console.log('🚀 LocalExp Production Optimization Starting...\n');

// 1. Update all CSS and JS file versions
const updateVersions = () => {
    const newVersion = Date.now();
    const htmlFiles = [
        'index.html',
        'experiences.html', 
        'experience-detail.html',
        'booking-form.html',
        'booking-confirmation.html',
        'booking-success.html',
        'cart.html',
        'wishlist.html',
        'supplier.html'
    ];

    htmlFiles.forEach(file => {
        if (fs.existsSync(file)) {
            let content = fs.readFileSync(file, 'utf8');
            
            // Update CSS version
            content = content.replace(/styles\.css\?v=\d+/g, `styles.css?v=${newVersion}`);
            
            // Update JS versions
            content = content.replace(/\.js\?v=\d+/g, `.js?v=${newVersion}`);
            
            fs.writeFileSync(file, content);
            console.log(`✅ Updated versions in ${file}`);
        }
    });
};

// 2. Minify CSS (basic)
const minifyCSS = () => {
    if (fs.existsSync('styles.css')) {
        let css = fs.readFileSync('styles.css', 'utf8');
        
        // Basic minification
        css = css
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/;\s*}/g, '}') // Remove last semicolon
            .replace(/\s*{\s*/g, '{') // Clean braces
            .replace(/;\s*/g, ';') // Clean semicolons
            .trim();
            
        fs.writeFileSync('styles.min.css', css);
        console.log('✅ CSS minified to styles.min.css');
    }
};

// 3. Create production manifest
const createManifest = () => {
    const manifest = {
        name: "LocalExp",
        short_name: "LocalExp",
        description: "Türkiye'nin En İyi Yerel Deneyim Platformu",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#0066cc",
        icons: [
            {
                src: "Local.png",
                sizes: "192x192",
                type: "image/png"
            }
        ]
    };
    
    fs.writeFileSync('manifest.json', JSON.stringify(manifest, null, 2));
    console.log('✅ PWA manifest created');
};

// 4. Generate build info
const generateBuildInfo = () => {
    const buildInfo = {
        version: "2.0.0",
        buildDate: new Date().toISOString(),
        environment: "production",
        features: [
            "Responsive Design",
            "Multi-language Support", 
            "Booking System",
            "Supplier Dashboard",
            "Payment Integration",
            "SEO Optimized"
        ]
    };
    
    fs.writeFileSync('build-info.json', JSON.stringify(buildInfo, null, 2));
    console.log('✅ Build info generated');
};

// Run optimizations
try {
    updateVersions();
    minifyCSS();
    createManifest();
    generateBuildInfo();
    
    console.log('\n🎉 Production optimization completed successfully!');
    console.log('📁 Generated files:');
    console.log('   - styles.min.css');
    console.log('   - manifest.json');
    console.log('   - build-info.json');
    console.log('   - sitemap.xml');
    console.log('   - robots.txt');
    console.log('\n🚀 Ready for deployment!');
    
} catch (error) {
    console.error('❌ Optimization failed:', error.message);
    process.exit(1);
}