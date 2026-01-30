// Tedarikçi dashboard işlevselliği

document.addEventListener('DOMContentLoaded', function() {
    // Giriş kontrolü
    checkAgentAuth();
    
    // Sidebar navigasyon
    initSidebarNavigation();
    
    // Mobile menu toggle
    initMobileMenu();
    
    // Ürün ekleme formu
    initProductForm();
    
    // Çıkış butonu
    initLogout();
    
    // Acente bilgilerini yükle
    loadAgentInfo();
});

// Giriş kontrolü
function checkAgentAuth() {
    const agentData = localStorage.getItem('agentData');
    
    if (!agentData) {
        window.location.href = 'agent-login.html';
        return;
    }
    
    return JSON.parse(agentData);
}

// Sidebar navigasyon
function initSidebarNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.dashboard-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Aktif nav item'ı güncelle
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Aktif section'ı güncelle
            sections.forEach(section => section.classList.remove('active'));
            const targetElement = document.getElementById(targetSection + '-section');
            if (targetElement) {
                targetElement.classList.add('active');
            }
            
            // Mobile'da sidebar'ı kapat
            if (window.innerWidth <= 768) {
                closeMobileSidebar();
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('dashboard-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (mobileToggle && sidebar && overlay) {
        mobileToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        });
        
        overlay.addEventListener('click', function() {
            closeMobileSidebar();
        });
        
        // ESC tuşu ile kapat
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileSidebar();
            }
        });
    }
}

// Mobile sidebar'ı kapat
function closeMobileSidebar() {
    const sidebar = document.getElementById('dashboard-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }
}

// Ürün ekleme formu
function initProductForm() {
    const form = document.getElementById('add-product-form');
    const addHighlightBtn = document.getElementById('add-highlight');
    const highlightsContainer = document.getElementById('highlights-container');
    
    if (addHighlightBtn) {
        addHighlightBtn.addEventListener('click', addHighlightField);
    }
    
    if (form) {
        form.addEventListener('submit', handleProductSubmit);
    }
    
    // Mevcut highlight silme butonları
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-highlight')) {
            removeHighlightField(e.target);
        }
    });
}

// Yeni highlight alanı ekleme
function addHighlightField() {
    const container = document.getElementById('highlights-container');
    const highlightItem = document.createElement('div');
    highlightItem.className = 'highlight-item';
    highlightItem.innerHTML = `
        <input type="text" name="highlights[]" placeholder="Örn: Profesyonel rehber eşliği">
        <button type="button" class="remove-highlight">×</button>
    `;
    container.appendChild(highlightItem);
}

// Highlight alanı silme
function removeHighlightField(button) {
    const container = document.getElementById('highlights-container');
    const highlightItems = container.querySelectorAll('.highlight-item');
    
    // En az bir alan bırak
    if (highlightItems.length > 1) {
        button.parentElement.remove();
    } else {
        showNotification('En az bir öne çıkan özellik eklemelisiniz', 'warning');
    }
}

// Ürün ekleme form submit
async function handleProductSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const highlights = formData.getAll('highlights[]').filter(h => h.trim() !== '');
    
    // Highlight kontrolü
    if (highlights.length === 0) {
        showNotification('En az bir öne çıkan özellik eklemelisiniz', 'error');
        return;
    }
    
    // Kontejyan kontrolü
    const quota = parseInt(formData.get('quota'));
    const capacity = parseInt(formData.get('capacity'));
    
    if (quota < capacity) {
        showNotification('Toplam kontejyan, maksimum kapasiteden az olamaz', 'error');
        return;
    }
    
    // Ürün verilerini topla
    const productData = {
        title: formData.get('title'),
        category: formData.get('category'),
        location: formData.get('city'), // Backend'de location olarak bekliyor
        duration: formData.get('duration'),
        description: formData.get('description'),
        short_description: formData.get('description').substring(0, 100) + '...',
        price: parseFloat(formData.get('price')),
        capacity: capacity,
        quota: quota,
        highlights: highlights,
        tour_program: formData.get('tourProgram'),
        included_services: formData.get('includedServices'),
        excluded_services: formData.get('excludedServices'),
        cancellation_policy: formData.get('cancellationPolicy'),
        weather_policy: formData.get('weatherPolicy'),
        safety_equipment: formData.get('safetyEquipment'),
        contact_phone: formData.get('contactPhone'),
        emergency_phone: formData.get('emergencyPhone')
    };
    
    try {
        // Loading durumu
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Ürün ekleniyor...';
        submitBtn.disabled = true;

        // API çağrısı
        const token = localStorage.getItem('agentToken');
        
        if (!token) {
            throw new Error('Oturum süresi dolmuş. Lütfen tekrar giriş yapın.');
        }

        const response = await fetch('http://localhost:3000/api/agents/experiences', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(productData)
        });

        const data = await response.json();

        if (response.ok && data.success) {
            // Komisyon hesaplama
            const commission = productData.price * 0.15;
            const agentEarning = productData.price * 0.85;
            
            showNotification(`Ürün başarıyla eklendi! Platform komisyonu: ₺${commission.toFixed(2)}, Sizin kazancınız: ₺${agentEarning.toFixed(2)}`, 'success');
            
            // Formu temizle
            e.target.reset();
            
            // Highlights container'ı sıfırla
            const container = document.getElementById('highlights-container');
            container.innerHTML = `
                <div class="highlight-item">
                    <input type="text" name="highlights[]" placeholder="Örn: Profesyonel rehber eşliği">
                    <button type="button" class="remove-highlight">×</button>
                </div>
            `;
            
            // Dashboard'a geç
            setTimeout(() => {
                document.querySelector('[data-section="dashboard"]').click();
                updateDashboardStats(); // İstatistikleri güncelle
            }, 2000);
        } else {
            throw new Error(data.error || 'Ürün ekleme başarısız');
        }
    } catch (error) {
        console.error('Product creation error:', error);
        
        // Fallback: Local storage'a kaydet
        const localProductData = {
            id: Date.now(),
            ...productData,
            agentId: JSON.parse(localStorage.getItem('agentData')).id,
            createdAt: new Date().toISOString(),
            status: 'active',
            bookings: 0,
            totalSold: 0,
            rating: 0,
            reviews: []
        };
        
        let products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
        products.push(localProductData);
        localStorage.setItem('agentProducts', JSON.stringify(products));
        
        const commission = productData.price * 0.15;
        const agentEarning = productData.price * 0.85;
        
        showNotification(`Ürün yerel olarak eklendi! (API: ${error.message}) Komisyon: ₺${commission.toFixed(2)}, Kazanç: ₺${agentEarning.toFixed(2)}`, 'warning');
        
        // Formu temizle
        e.target.reset();
        
        setTimeout(() => {
            document.querySelector('[data-section="dashboard"]').click();
        }, 2000);
    } finally {
        // Loading durumunu kaldır
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Çıkış işlemi
function initLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
                localStorage.removeItem('agentData');
                localStorage.removeItem('rememberAgent');
                window.location.href = 'agent-login.html';
            }
        });
    }
}

// Tedarikçi bilgilerini yükle
function loadAgentInfo() {
    const agentData = JSON.parse(localStorage.getItem('agentData'));
    const agentNameElement = document.getElementById('agent-name');
    
    if (agentNameElement && agentData) {
        agentNameElement.textContent = agentData.name;
    }
    
    // İstatistikleri güncelle
    updateDashboardStats();
}

// Dashboard istatistiklerini güncelle
function updateDashboardStats() {
    const agentData = JSON.parse(localStorage.getItem('agentData'));
    const products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Bu tedarikçiye ait ürünleri filtrele
    const agentProducts = products.filter(product => product.agentId === agentData.id);
    
    // Bu tedarikçiye ait rezervasyonları filtrele
    const agentBookings = bookings.filter(booking => {
        const product = agentProducts.find(p => p.id == booking.experienceId);
        return product && product.agentId === agentData.id;
    });
    
    // Bu ay rezervasyonları (son 30 gün)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const thisMonthBookings = agentBookings.filter(booking => 
        new Date(booking.createdAt) >= thirtyDaysAgo
    );
    
    // Toplam kazanç hesapla
    const totalEarnings = agentBookings.reduce((total, booking) => {
        if (booking.status === 'confirmed' || booking.status === 'completed') {
            return total + (booking.pricing.total * 0.85); // %85 acente payı
        }
        return total;
    }, 0);
    
    // Bu ay kazanç
    const thisMonthEarnings = thisMonthBookings.reduce((total, booking) => {
        if (booking.status === 'confirmed' || booking.status === 'completed') {
            return total + (booking.pricing.total * 0.85); // %85 tedarikçi payı
        }
        return total;
    }, 0);
    
    // Ortalama puan hesapla
    const allReviews = agentProducts.flatMap(product => product.reviews || []);
    const averageRating = allReviews.length > 0 
        ? (allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length).toFixed(1)
        : '0.0';
    
    // DOM'u güncelle
    updateStatCard('Aktif Ürünler', agentProducts.filter(p => p.status === 'active').length, `+${agentProducts.length - agentProducts.filter(p => p.status === 'active').length} toplam`);
    updateStatCard('Bu Ay Rezervasyon', thisMonthBookings.length, `${agentBookings.length} toplam`);
    updateStatCard('Bu Ay Kazanç', `₺${thisMonthEarnings.toLocaleString()}`, `₺${totalEarnings.toLocaleString()} toplam`);
    updateStatCard('Ortalama Puan', averageRating, `${allReviews.length} yorum`);
}

// Stat card güncelle
function updateStatCard(title, number, change) {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        const titleElement = card.querySelector('h3');
        if (titleElement && titleElement.textContent === title) {
            const numberElement = card.querySelector('.stat-number');
            const changeElement = card.querySelector('.stat-change');
            
            if (numberElement) numberElement.textContent = number;
            if (changeElement) changeElement.textContent = change;
        }
    });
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

// Fiyat inputu için komisyon hesaplama
document.addEventListener('DOMContentLoaded', function() {
    const priceInput = document.getElementById('product-price');
    
    if (priceInput) {
        priceInput.addEventListener('input', function() {
            const price = parseFloat(this.value) || 0;
            const commission = price * 0.15;
            const agentEarning = price * 0.85;
            
            const small = this.parentElement.querySelector('small');
            if (small) {
                small.innerHTML = `Platform komisyonu: ₺${commission.toFixed(2)} (%15) - Sizin kazancınız: ₺${agentEarning.toFixed(2)} (%85)`;
            }
        });
    }
});

// Rezervasyon yönetimi
function initBookingManagement() {
    loadBookings();
    initBookingFilters();
}

// Rezervasyonları yükle
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const agentData = JSON.parse(localStorage.getItem('agentData'));
    const agentProducts = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    
    // Bu tedarikçiye ait rezervasyonları filtrele
    const agentBookings = bookings.filter(booking => {
        const product = agentProducts.find(p => p.id == booking.experienceId);
        return product && product.agentId === agentData.id;
    });
    
    displayBookings(agentBookings);
}

// Rezervasyonları göster
function displayBookings(bookings) {
    const bookingsList = document.getElementById('bookings-list');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="no-bookings">
                <h3>Henüz rezervasyon yok</h3>
                <p>Müşteriler rezervasyon yaptığında burada görünecek</p>
            </div>
        `;
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-card" data-status="${booking.status}">
            <div class="booking-header">
                <div class="booking-info">
                    <h3>${booking.experienceTitle}</h3>
                    <div class="booking-id">Rezervasyon: ${booking.id}</div>
                    <div class="booking-date">Oluşturulma: ${new Date(booking.createdAt).toLocaleDateString('tr-TR')}</div>
                </div>
                <div class="booking-status ${booking.status}">
                    ${getStatusText(booking.status)}
                </div>
            </div>
            
            <div class="booking-details">
                <div class="customer-info">
                    <h4>Müşteri Bilgileri</h4>
                    <p><strong>Ad Soyad:</strong> ${booking.customerInfo.firstName} ${booking.customerInfo.lastName}</p>
                    <p><strong>E-posta:</strong> ${booking.customerInfo.email}</p>
                    <p><strong>Telefon:</strong> ${booking.customerInfo.phone}</p>
                </div>
                
                <div class="booking-info-details">
                    <h4>Rezervasyon Detayları</h4>
                    <p><strong>Tur Tarihi:</strong> ${new Date(booking.bookingDetails.date).toLocaleDateString('tr-TR')}</p>
                    <p><strong>Kişi Sayısı:</strong> ${booking.bookingDetails.guestCount} kişi</p>
                    <p><strong>Toplam Tutar:</strong> ₺${booking.pricing.total.toLocaleString()}</p>
                    <p><strong>Ödeme Yöntemi:</strong> ${booking.paymentMethod === 'credit-card' ? 'Kredi Kartı' : 'Banka Havalesi'}</p>
                    ${booking.bookingDetails.specialRequests ? `<p><strong>Özel İstekler:</strong> ${booking.bookingDetails.specialRequests}</p>` : ''}
                </div>
            </div>
            
            <div class="booking-actions">
                ${booking.status === 'confirmed' ? `
                    <button class="btn-primary" onclick="updateBookingStatus('${booking.id}', 'completed')">
                        Tamamlandı Olarak İşaretle
                    </button>
                    <button class="btn-warning" onclick="updateBookingStatus('${booking.id}', 'cancelled')">
                        İptal Et
                    </button>
                ` : ''}
                
                <button class="btn-outline" onclick="contactCustomer('${booking.customerInfo.phone}', '${booking.experienceTitle}')">
                    📞 Müşteriyi Ara
                </button>
                
                <button class="btn-outline" onclick="sendWhatsApp('${booking.customerInfo.phone}', '${booking.experienceTitle}', '${booking.id}')">
                    💬 WhatsApp Gönder
                </button>
                
                <button class="btn-outline" onclick="sendConfirmationEmail('${booking.customerInfo.email}', '${booking.experienceTitle}', '${booking.id}')">
                    📧 Onay E-postası Gönder
                </button>
            </div>
        </div>
    `).join('');
}

// Durum metni
function getStatusText(status) {
    const statusTexts = {
        'confirmed': 'Onaylandı',
        'completed': 'Tamamlandı',
        'cancelled': 'İptal Edildi'
    };
    return statusTexts[status] || status;
}

// Rezervasyon durumu güncelle
function updateBookingStatus(bookingId, newStatus) {
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex !== -1) {
        const oldStatus = bookings[bookingIndex].status;
        bookings[bookingIndex].status = newStatus;
        bookings[bookingIndex].updatedAt = new Date().toISOString();
        
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        // Başarı mesajı
        showNotification(`Rezervasyon durumu "${getStatusText(newStatus)}" olarak güncellendi`, 'success');
        
        // Rezervasyonları yeniden yükle
        loadBookings();
        
        // Eğer iptal edildiyse kontejyanı geri ver
        if (newStatus === 'cancelled' && oldStatus !== 'cancelled') {
            restoreQuota(bookings[bookingIndex]);
        }
    }
}

// İptal durumunda kontejyanı geri ver
function restoreQuota(booking) {
    let products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const productIndex = products.findIndex(p => p.id == booking.experienceId);
    
    if (productIndex !== -1) {
        products[productIndex].availableQuota += booking.bookingDetails.guestCount;
        products[productIndex].totalSold -= booking.bookingDetails.guestCount;
        localStorage.setItem('agentProducts', JSON.stringify(products));
    }
}

// Rezervasyon filtreleri
function initBookingFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Aktif tab'ı güncelle
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Rezervasyonları filtrele
            const status = this.getAttribute('data-status');
            filterBookings(status);
        });
    });
}

// Rezervasyonları filtrele
function filterBookings(status) {
    const bookingCards = document.querySelectorAll('.booking-card');
    
    bookingCards.forEach(card => {
        if (status === 'all' || card.getAttribute('data-status') === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Müşteriyi ara
function contactCustomer(phone, experienceTitle) {
    if (confirm(`${phone} numarasını aramak istediğinizden emin misiniz?`)) {
        window.open(`tel:${phone}`);
    }
}

// WhatsApp mesajı gönder
function sendWhatsApp(phone, experienceTitle, bookingId) {
    const message = `Merhaba,
${experienceTitle} rezervasyonunuz (${bookingId}) onaylanmıştır! 🎉

Rezervasyon detaylarınızı kontrol ettik ve her şey hazır. Tur günü için size detaylı bilgi göndereceğiz.

📅 Tur öncesi size:
• Buluşma noktası detayları
• Saat bilgisi
• Gerekli malzemeler listesi
• Hava durumu güncellemesi

Herhangi bir sorunuz varsa bize ulaşabilirsiniz.

İyi günler! 🌟`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}

// Onay e-postası gönder
function sendConfirmationEmail(email, experienceTitle, bookingId) {
    const subject = `${experienceTitle} - Rezervasyon Onayı (${bookingId})`;
    const body = `Merhaba,

${experienceTitle} rezervasyonunuz başarıyla onaylanmıştır!

Rezervasyon Numarası: ${bookingId}

Tur öncesi size detaylı bilgilendirme e-postası göndereceğiz. Bu e-postada şunları bulacaksınız:
• Buluşma noktası ve saat bilgisi
• Gerekli malzemeler listesi
• Hava durumu politikası
• İletişim bilgileri

Herhangi bir sorunuz varsa bizimle iletişime geçebilirsiniz.

Teşekkürler!
Premium Deneyimler Ekibi`;

    const mailtoURL = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoURL);
}

// Ürünleri yükle
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const agentData = JSON.parse(localStorage.getItem('agentData'));
    
    // Bu tedarikçiye ait ürünleri filtrele
    const agentProducts = products.filter(product => product.agentId === agentData.id);
    
    displayProducts(agentProducts);
}

// Ürünleri göster
function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <h3>Henüz ürün yok</h3>
                <p>İlk tur ürününüzü eklemek için "Ürün Ekle" bölümüne gidin</p>
                <button class="cta-button" onclick="document.querySelector('[data-section=\\"add-product\\"]').click()">
                    Ürün Ekle
                </button>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-header">
                <h3>${product.title}</h3>
                <div class="product-status ${product.status}">
                    ${product.status === 'active' ? 'Aktif' : 'Pasif'}
                </div>
            </div>
            
            <div class="product-info">
                <div class="product-detail">
                    <span class="label">Şehir:</span>
                    <span>${product.city}</span>
                </div>
                <div class="product-detail">
                    <span class="label">Fiyat:</span>
                    <span>₺${product.price}</span>
                </div>
                <div class="product-detail">
                    <span class="label">Kontejyan:</span>
                    <span>${product.availableQuota}/${product.quota} kişi</span>
                </div>
                <div class="product-detail">
                    <span class="label">Toplam Satış:</span>
                    <span>${product.totalSold || 0} kişi</span>
                </div>
                <div class="product-detail">
                    <span class="label">Rezervasyon:</span>
                    <span>${product.bookings || 0} adet</span>
                </div>
            </div>
            
            <div class="product-actions">
                <button class="btn-primary" onclick="editProduct(${product.id})">
                    Düzenle
                </button>
                <button class="btn-outline" onclick="viewProduct(${product.id})">
                    Görüntüle
                </button>
                <button class="btn-${product.status === 'active' ? 'warning' : 'success'}" 
                        onclick="toggleProductStatus(${product.id})">
                    ${product.status === 'active' ? 'Pasif Yap' : 'Aktif Yap'}
                </button>
            </div>
        </div>
    `).join('');
}

// Ürün durumu değiştir
function toggleProductStatus(productId) {
    let products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const productIndex = products.findIndex(p => p.id == productId);
    
    if (productIndex !== -1) {
        const newStatus = products[productIndex].status === 'active' ? 'inactive' : 'active';
        products[productIndex].status = newStatus;
        localStorage.setItem('agentProducts', JSON.stringify(products));
        
        showNotification(`Ürün ${newStatus === 'active' ? 'aktif' : 'pasif'} yapıldı`, 'success');
        loadProducts();
    }
}

// Ürün düzenle
function editProduct(productId) {
    showNotification('Ürün düzenleme özelliği yakında eklenecek', 'info');
}

// Ürün görüntüle
function viewProduct(productId) {
    const products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const product = products.find(p => p.id == productId);
    
    if (product) {
        // Yeni sekmede ürün detay sayfasını aç
        window.open(`experience-detail.html?experience=${product.title}`, '_blank');
    }
}

// Sayfa yüklendiğinde rezervasyon ve ürün yönetimini başlat
document.addEventListener('DOMContentLoaded', function() {
    // Mevcut kodlar...
    
    // Demo ürünleri ekle (ilk kez açıldığında)
    addDemoProducts();
    
    // Rezervasyon yönetimi
    setTimeout(() => {
        initBookingManagement();
        loadProducts();
    }, 500);
});

// Demo ürünleri ekle
function addDemoProducts() {
    const agentData = JSON.parse(localStorage.getItem('agentData'));
    const existingProducts = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    
    // Eğer bu tedarikçi için ürün yoksa demo ürünleri ekle
    const agentProducts = existingProducts.filter(p => p.agentId === agentData.id);
    
    if (agentProducts.length === 0) {
        const demoProducts = [
            {
                id: Date.now() + 1,
                title: 'Kapadokya Balon Turu',
                category: 'macera',
                city: 'Kapadokya',
                duration: '3 saat',
                description: 'Kapadokya\'nın büyüleyici manzarasını havadan izleyin. Profesyonel pilotlar eşliğinde güvenli ve unutulmaz bir deneyim.',
                price: 450,
                capacity: 16,
                quota: 100,
                availableQuota: 100,
                minBooking: 1,
                highlights: ['Profesyonel pilot', 'Güvenlik sertifikası', 'Şampanya ikramı', 'Uçuş sertifikası'],
                tourProgram: '06:00 - Otel karşılama\n07:00 - Balon sahası varış\n07:30 - Güvenlik brifingi\n08:00 - Balon uçuşu (1 saat)\n09:00 - Şampanya ikramı\n09:30 - Otel dönüş',
                includedServices: 'Otel transfer, profesyonel pilot, güvenlik ekipmanları, şampanya ikramı, uçuş sertifikası',
                excludedServices: 'Kişisel harcamalar, bahşişler, ek yemek ve içecekler',
                cancellationPolicy: 'flexible',
                weatherPolicy: 'reschedule',
                safetyEquipment: 'Sertifikalı balonlar, deneyimli pilotlar, acil durum ekipmanları, sigorta kapsamı',
                contactPhone: '+90 532 123 45 67',
                emergencyPhone: '+90 532 123 45 68',
                agentId: agentData.id,
                createdAt: new Date().toISOString(),
                status: 'active',
                bookings: 0,
                totalSold: 0,
                rating: 4.8,
                reviews: []
            },
            {
                id: Date.now() + 2,
                title: 'İstanbul Tarihi Tur',
                category: 'kultur',
                city: 'İstanbul',
                duration: 'Tam gün',
                description: 'İstanbul\'un tarihi yarımadasında Ayasofya, Sultanahmet Camii ve Topkapı Sarayı\'nı keşfedin.',
                price: 280,
                capacity: 25,
                quota: 150,
                availableQuota: 150,
                minBooking: 2,
                highlights: ['Rehber eşliği', 'Müze girişleri', 'Öğle yemeği', 'Ulaşım'],
                tourProgram: '09:00 - Buluşma\n09:30 - Ayasofya ziyareti\n11:00 - Sultanahmet Camii\n12:30 - Öğle yemeği\n14:00 - Topkapı Sarayı\n16:00 - Kapalıçarşı\n17:30 - Tur sonu',
                includedServices: 'Profesyonel rehber, müze girişleri, öğle yemeği, ulaşım',
                excludedServices: 'Kişisel harcamalar, bahşişler, ekstra aktiviteler',
                cancellationPolicy: 'moderate',
                weatherPolicy: 'alternative',
                safetyEquipment: 'Grup takip sistemi, acil durum iletişimi, sigorta',
                contactPhone: '+90 532 987 65 43',
                emergencyPhone: '+90 532 987 65 44',
                agentId: agentData.id,
                createdAt: new Date().toISOString(),
                status: 'active',
                bookings: 0,
                totalSold: 0,
                rating: 4.6,
                reviews: []
            }
        ];
        
        // Mevcut ürünlere ekle
        const allProducts = [...existingProducts, ...demoProducts];
        localStorage.setItem('agentProducts', JSON.stringify(allProducts));
    }
}