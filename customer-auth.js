// LocalExp Customer Authentication System - Güvenli Versiyon
(function() {
    'use strict';
    
    // API'nin yüklendiğini kontrol et
    function checkAPI() {
        if (typeof api === 'undefined') {
            console.log('⏳ Waiting for API...');
            setTimeout(checkAPI, 100);
            return;
        }
        
        console.log('✅ API loaded, initializing auth...');
        initializeAuth();
    }
    
    // DOM yüklendiğinde başlat
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkAPI);
    } else {
        checkAPI();
    }
    
    function initializeAuth() {
        // Global değişkenler
        let currentUser = api.getCurrentUser();
    
    // Sayfa yüklendiğinde kullanıcı durumunu kontrol et
    updateUIForUser();
    
    // API sağlık kontrolü
    checkAPIHealth();
    
    // Profil butonuna tıklama
    const profileBtn = document.getElementById('profile-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (currentUser) {
                // Kullanıcı giriş yapmışsa profil modalını aç
                openProfileModal();
            } else {
                // Kullanıcı giriş yapmamışsa login modalını aç
                openLoginModal();
            }
        });
    }
    
    // Modern login form handler
    const modernLoginForm = document.getElementById('modernLoginForm');
    if (modernLoginForm) {
        modernLoginForm.addEventListener('submit', handleModernLogin);
    }
    
    // Social login handlers
    setupSocialLoginHandlers();
    
    // API sağlık kontrolü
    async function checkAPIHealth() {
        const isHealthy = await api.healthCheck();
        if (!isHealthy) {
            showNotification('Sunucu bağlantısı kurulamadı. Çevrimdışı modda çalışıyorsunuz.', 'warning');
        }
    }
    
    // Modern login form handler
    async function handleModernLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('modernEmail').value.trim();
        
        if (!email) {
            showNotification('Lütfen e-posta adresinizi girin', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Lütfen geçerli bir e-posta adresi girin', 'error');
            return;
        }
        
        try {
            // Loading durumu göster
            const submitBtn = e.target.querySelector('.continue-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Giriş yapılıyor...';
            submitBtn.disabled = true;
            
            // Demo için otomatik giriş/kayıt
            const userData = {
                email: email,
                name: email.split('@')[0],
                phone: '+90 555 123 45 67'
            };
            
            // API'ye kayıt/giriş dene
            let response;
            try {
                response = await api.login(email, '123456'); // Demo şifre
            } catch (error) {
                // Giriş başarısız ise kayıt dene
                response = await api.register({
                    ...userData,
                    password: '123456'
                });
            }
            
            if (response.success !== false) {
                currentUser = api.getCurrentUser();
                updateUIForUser();
                closeLoginModal();
                showNotification(`Hoş geldiniz, ${userData.name}!`, 'success');
                
                // Sepet badge'ini güncelle
                updateCartBadge();
            } else {
                throw new Error(response.error || 'Giriş başarısız');
            }
            
        } catch (error) {
            console.error('Login error:', error);
            showNotification('Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.', 'error');
        } finally {
            // Loading durumunu kaldır
            const submitBtn = e.target.querySelector('.continue-btn');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }
    
    // Social login handlers
    function setupSocialLoginHandlers() {
        // Google login
        const googleBtn = document.querySelector('.google-btn');
        if (googleBtn) {
            googleBtn.addEventListener('click', function() {
                handleSocialLogin('google');
            });
        }
        
        // Apple login
        const appleBtn = document.querySelector('.apple-btn');
        if (appleBtn) {
            appleBtn.addEventListener('click', function() {
                handleSocialLogin('apple');
            });
        }
        
        // Facebook login
        const facebookBtn = document.querySelector('.facebook-btn');
        if (facebookBtn) {
            facebookBtn.addEventListener('click', function() {
                handleSocialLogin('facebook');
            });
        }
    }
    
    // Social login handler
    async function handleSocialLogin(provider) {
        try {
            showNotification(`${provider} ile giriş yapılıyor...`, 'info');
            
            // Demo için otomatik giriş
            const demoUsers = {
                google: { email: 'demo@gmail.com', name: 'Google Kullanıcısı' },
                apple: { email: 'demo@icloud.com', name: 'Apple Kullanıcısı' },
                facebook: { email: 'demo@facebook.com', name: 'Facebook Kullanıcısı' }
            };
            
            const userData = demoUsers[provider];
            
            // API'ye kayıt/giriş dene
            let response;
            try {
                response = await api.login(userData.email, '123456');
            } catch (error) {
                response = await api.register({
                    ...userData,
                    password: '123456',
                    phone: '+90 555 123 45 67'
                });
            }
            
            if (response.success !== false) {
                currentUser = api.getCurrentUser();
                updateUIForUser();
                closeLoginModal();
                showNotification(`${provider} ile giriş başarılı!`, 'success');
                updateCartBadge();
            }
            
        } catch (error) {
            console.error('Social login error:', error);
            showNotification(`${provider} ile giriş başarısız`, 'error');
        }
    }
    
    // Login modal işlevleri
    function openLoginModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.classList.add('show');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeLoginModal() {
        const modal = document.getElementById('loginModal');
        if (modal) {
            modal.classList.remove('show');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Global close function
    window.closeLoginModal = closeLoginModal;
    
    // Profil modal işlevleri
    function openProfileModal() {
        const modal = document.getElementById('profileModal');
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
            updateProfileModalContent();
        }
    }
    
    function closeProfileModal() {
        const modal = document.getElementById('profileModal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    }
    
    // Profil modal içeriğini güncelle
    function updateProfileModalContent() {
        if (!currentUser) return;
        
        // Kullanıcı adını güncelle
        const userNameElements = document.querySelectorAll('.profile-user-name');
        userNameElements.forEach(el => {
            el.textContent = currentUser.name || currentUser.email;
        });
        
        // Kullanıcı email'ini güncelle
        const userEmailElements = document.querySelectorAll('.profile-user-email');
        userEmailElements.forEach(el => {
            el.textContent = currentUser.email;
        });
    }
    
    // Kullanıcı arayüzünü güncelle
    function updateUIForUser() {
        const profileBtn = document.getElementById('profile-btn');
        const profileText = profileBtn?.querySelector('.gyg-nav-text');
        
        if (currentUser && profileText) {
            profileText.textContent = currentUser.name || 'Profil';
        } else if (profileText) {
            profileText.textContent = 'Giriş Yap';
        }
        
        // Diğer sayfalardaki profil butonlarını da güncelle
        updateAllProfileButtons();
    }
    
    // Tüm sayfalardaki profil butonlarını güncelle
    function updateAllProfileButtons() {
        const allProfileBtns = document.querySelectorAll('.gyg-profile-btn .gyg-nav-text');
        allProfileBtns.forEach(btn => {
            if (currentUser) {
                btn.textContent = currentUser.name || 'Profil';
            } else {
                btn.textContent = 'Giriş Yap';
            }
        });
    }
    
    // Çıkış yap
    window.logout = async function() {
        try {
            await api.logout();
            currentUser = null;
            updateUIForUser();
            closeProfileModal();
            showNotification('Başarıyla çıkış yaptınız', 'success');
            
            // Sepet badge'ini sıfırla
            updateCartBadge();
            
            // Ana sayfaya yönlendir
            if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
                window.location.href = 'index.html';
            }
        } catch (error) {
            console.error('Logout error:', error);
            showNotification('Çıkış sırasında bir hata oluştu', 'error');
        }
    };
    
    // Email validasyonu
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Sepet badge'ini güncelle
    function updateCartBadge() {
        const cartBadge = document.getElementById('cartBadge');
        if (!cartBadge) return;
        
        if (currentUser) {
            // Kullanıcı giriş yapmışsa sepet sayısını göster
            api.getCart().then(cart => {
                const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
                cartBadge.textContent = itemCount;
                cartBadge.style.display = itemCount > 0 ? 'block' : 'none';
            }).catch(error => {
                console.error('Cart update error:', error);
                cartBadge.style.display = 'none';
            });
        } else {
            // Kullanıcı giriş yapmamışsa badge'i gizle
            cartBadge.style.display = 'none';
        }
    }
    
    // Global cart badge update function
    window.updateCartBadge = updateCartBadge;
    
    // Profil modal event handlers
    document.addEventListener('click', function(e) {
        // Profil modal kapatma
        if (e.target.id === 'profileModal' || e.target.classList.contains('profile-modal-close')) {
            closeProfileModal();
        }
        
        // Login modal kapatma
        if (e.target.id === 'loginModal' || e.target.classList.contains('modern-close')) {
            closeLoginModal();
        }
        
        // Profil menü öğeleri
        if (e.target.closest('.profile-login-section-modal')) {
            if (!currentUser) {
                closeProfileModal();
                openLoginModal();
            }
        }
        
        // Çıkış yap
        if (e.target.closest('.profile-logout-btn')) {
            logout();
        }
        
        // Tema değiştir
        if (e.target.closest('.theme-toggle')) {
            toggleTheme();
        }
    });
    
    // Tema değiştirme
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        showNotification(`${newTheme === 'dark' ? 'Karanlık' : 'Aydınlık'} tema aktif`, 'info');
    }
    
    // Tema yükle
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
    // Sayfa yüklendiğinde tema yükle
    loadTheme();
    
    // ESC tuşu ile modal kapatma
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLoginModal();
            closeProfileModal();
        }
    });
    // Global olarak erişilebilir fonksiyonlar
    window.closeLoginModal = closeLoginModal;
    window.showNotification = showNotification;
    window.getCurrentUser = () => currentUser;
    window.updateCartBadge = updateCartBadge;
    
    } // initializeAuth function end
})(); // IIFE end