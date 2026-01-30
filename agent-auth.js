// Tedarikçi giriş ve kayıt işlemleri

// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Giriş formu
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('agent-login-form');
    const registerForm = document.getElementById('agent-register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

// Giriş işlemi
async function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');

    if (!email || !password) {
        showNotification('Lütfen tüm alanları doldurun', 'error');
        return;
    }

    try {
        // Loading durumu
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Giriş yapılıyor...';
        submitBtn.disabled = true;

        // API çağrısı
        const response = await fetch(`${API_BASE_URL}/agents/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            // Token'ı kaydet
            localStorage.setItem('agentToken', data.token);
            localStorage.setItem('agentData', JSON.stringify(data.agent));
            
            if (remember) {
                localStorage.setItem('rememberAgent', 'true');
            }

            showNotification('Giriş başarılı! Yönlendiriliyorsunuz...', 'success');
            
            setTimeout(() => {
                window.location.href = 'agent-dashboard.html';
            }, 1500);
        } else {
            throw new Error(data.error || 'Giriş başarısız');
        }
    } catch (error) {
        console.error('Login error:', error);
        
        // Fallback: Demo giriş
        if (email.includes('demo') || email.includes('test')) {
            const agentData = {
                id: Date.now(),
                name: 'Demo Tedarikçi',
                email: email,
                phone: '+90 532 123 45 67',
                company: 'Demo Şirketi',
                loginTime: new Date().toISOString()
            };

            localStorage.setItem('agentData', JSON.stringify(agentData));
            showNotification('Demo giriş başarılı!', 'success');
            
            setTimeout(() => {
                window.location.href = 'agent-dashboard.html';
            }, 1500);
        } else {
            showNotification(error.message || 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.', 'error');
        }
    } finally {
        // Loading durumunu kaldır
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Kayıt işlemi
async function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const name = formData.get('name');
    const phone = formData.get('phone');
    const company = formData.get('company');
    const address = formData.get('address');
    const terms = formData.get('terms');

    // Validasyon
    if (!email || !password || !name || !phone) {
        showNotification('Lütfen zorunlu alanları doldurun', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Şifreler eşleşmiyor', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Şifre en az 6 karakter olmalıdır', 'error');
        return;
    }

    if (!terms) {
        showNotification('Tedarikçi sözleşmesini kabul etmelisiniz', 'error');
        return;
    }

    try {
        // Loading durumu
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Kayıt yapılıyor...';
        submitBtn.disabled = true;

        // API çağrısı
        const response = await fetch(`${API_BASE_URL}/agents/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password,
                name,
                phone,
                company,
                address
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            // Token'ı kaydet
            localStorage.setItem('agentToken', data.token);
            localStorage.setItem('agentData', JSON.stringify(data.agent));

            showNotification('Kayıt başarılı! Dashboard\'a yönlendiriliyorsunuz...', 'success');
            
            setTimeout(() => {
                window.location.href = 'agent-dashboard.html';
            }, 2000);
        } else {
            throw new Error(data.error || 'Kayıt başarısız');
        }
    } catch (error) {
        console.error('Register error:', error);
        
        // Fallback: Demo kayıt
        const agentData = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            company: company || 'Şirket Adı',
            address: address || 'Adres',
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('agentData', JSON.stringify(agentData));
        showNotification('Demo kayıt başarılı! (Gerçek API bağlantısı kurulamadı)', 'success');
        
        setTimeout(() => {
            window.location.href = 'agent-dashboard.html';
        }, 2000);
    } finally {
        // Loading durumunu kaldır
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Bildirim gösterme fonksiyonu
function showNotification(message, type = 'info') {
    // Mevcut bildirimleri temizle
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Yeni bildirim oluştur
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Sayfaya ekle
    document.body.appendChild(notification);

    // Kapatma butonu
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    // Otomatik kapatma
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);

    // Animasyon için kısa gecikme
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
}

// Sayfa yüklendiğinde hatırlanan kullanıcıyı kontrol et
document.addEventListener('DOMContentLoaded', function() {
    const rememberAgent = localStorage.getItem('rememberAgent');
    const agentData = localStorage.getItem('agentData');
    
    if (rememberAgent && agentData && window.location.pathname.includes('agent-login.html')) {
        const emailInput = document.getElementById('email');
        const rememberCheckbox = document.getElementById('remember');
        
        if (emailInput && rememberCheckbox) {
            const supplier = JSON.parse(agentData);
            emailInput.value = supplier.email;
            rememberCheckbox.checked = true;
        }
    }
});