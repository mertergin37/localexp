// LocalExp Experiences Loader - API Entegrasyonu
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 Experiences Loader başlatılıyor...');
    
    // API'nin yüklenip yüklenmediğini kontrol et
    if (typeof api === 'undefined') {
        console.error('❌ API Client yüklenmedi!');
        showNotification('API bağlantısı kurulamadı', 'error');
        return;
    }
    
    console.log('✅ API Client yüklendi');
    
    // Ana sayfadaki kategoriler bölümünü yükle
    await loadCategoriesSection();
    
    // Modal içindeki deneyimleri yükle
    await loadModalExperiences();
    
    // Sepete ekleme butonları için event listener
    setupAddToCartButtons();
    
    // Ana sayfadaki kategoriler bölümünü yükle
    async function loadCategoriesSection() {
        try {
            const experiences = await api.getExperiences();
            
            if (experiences && experiences.length > 0) {
                // Kategorileri grupla
                const categories = groupByCategory(experiences);
                updateCategoriesGrid(categories);
            }
        } catch (error) {
            console.error('Categories loading error:', error);
            // Hata durumunda varsayılan kategorileri göster
        }
    }
    
    // Modal içindeki deneyimleri yükle
    async function loadModalExperiences() {
        try {
            const experiences = await api.getExperiences();
            
            if (experiences && experiences.length > 0) {
                // Destinations modalını güncelle
                updateDestinationsModal(experiences);
                
                // Activities modalını güncelle  
                updateActivitiesModal(experiences);
            }
        } catch (error) {
            console.error('Modal experiences loading error:', error);
        }
    }
    
    // Kategorilere göre grupla
    function groupByCategory(experiences) {
        const categoryMap = {};
        
        experiences.forEach(exp => {
            const category = exp.category || 'Diğer';
            if (!categoryMap[category]) {
                categoryMap[category] = [];
            }
            categoryMap[category].push(exp);
        });
        
        return categoryMap;
    }
    
    // Kategoriler grid'ini güncelle
    function updateCategoriesGrid(categories) {
        const categoriesGrid = document.querySelector('.gyg-categories-grid');
        if (!categoriesGrid) return;
        
        // Kategori ikonları
        const categoryIcons = {
            'Macera': '🏔️',
            'Kültür': '🏛️',
            'Tekne Turu': '🚤',
            'Yemek': '🍽️',
            'Doğa': '🌿',
            'Eğlence': '🎭',
            'Müze': '🖼️',
            'Diğer': '🎯'
        };
        
        // Mevcut kategorileri temizle (sadece dinamik olanları)
        const existingCards = categoriesGrid.querySelectorAll('.dynamic-category');
        existingCards.forEach(card => card.remove());
        
        // Yeni kategorileri ekle
        Object.keys(categories).slice(0, 3).forEach(categoryName => {
            const experiences = categories[categoryName];
            const icon = categoryIcons[categoryName] || categoryIcons['Diğer'];
            
            const categoryCard = document.createElement('a');
            categoryCard.href = '#';
            categoryCard.className = 'gyg-category-card dynamic-category';
            categoryCard.innerHTML = `
                <div class="gyg-category-icon">${icon}</div>
                <span class="gyg-category-name">${categoryName} (${experiences.length})</span>
            `;
            
            // Tıklama eventi - ilgili modalı aç
            categoryCard.addEventListener('click', function(e) {
                e.preventDefault();
                openActivitiesModalWithCategory(categoryName);
            });
            
            categoriesGrid.appendChild(categoryCard);
        });
    }
    
    // Destinations modalını güncelle
    function updateDestinationsModal(experiences) {
        const destinationsGrid = document.querySelector('#destinationsModal .destinations-grid-modal');
        if (!destinationsGrid) return;
        
        // Mevcut içeriği temizle
        destinationsGrid.innerHTML = '';
        
        // Deneyimleri ekle
        experiences.slice(0, 12).forEach(exp => {
            const destinationItem = document.createElement('a');
            destinationItem.href = '#';
            destinationItem.className = 'destination-item-modal';
            destinationItem.innerHTML = `
                <div class="destination-icon-modal">🎯</div>
                <div class="destination-info-modal">
                    <div class="destination-name-modal">${exp.title}</div>
                    <div class="destination-description-modal">${exp.location} - ${exp.price}₺'den başlayan fiyatlarla</div>
                </div>
            `;
            
            // Tıklama eventi - deneyim detayına git
            destinationItem.addEventListener('click', function(e) {
                e.preventDefault();
                openExperienceDetail(exp.id);
            });
            
            destinationsGrid.appendChild(destinationItem);
        });
    }
    
    // Activities modalını güncelle
    function updateActivitiesModal(experiences) {
        const activitiesGrid = document.querySelector('#activitiesModal .destinations-grid-modal');
        if (!activitiesGrid) return;
        
        // Mevcut içeriği temizle
        activitiesGrid.innerHTML = '';
        
        // Aktiviteleri ekle
        experiences.forEach(exp => {
            const activityItem = document.createElement('a');
            activityItem.href = '#';
            activityItem.className = 'destination-item-modal';
            activityItem.innerHTML = `
                <div class="destination-icon-modal">🎪</div>
                <div class="destination-info-modal">
                    <div class="destination-name-modal">${exp.title}</div>
                    <div class="destination-description-modal">${exp.short_description || exp.description.substring(0, 50) + '...'}</div>
                </div>
            `;
            
            // Tıklama eventi - deneyim detayına git
            activityItem.addEventListener('click', function(e) {
                e.preventDefault();
                openExperienceDetail(exp.id);
            });
            
            activitiesGrid.appendChild(activityItem);
        });
    }
    
    // Kategoriye göre activities modalını aç
    function openActivitiesModalWithCategory(categoryName) {
        const activitiesModal = document.getElementById('activitiesModal');
        if (activitiesModal) {
            // Sidebar'da ilgili kategoriyi aktif yap
            const sidebarRegions = activitiesModal.querySelectorAll('.sidebar-region');
            sidebarRegions.forEach(region => {
                region.classList.remove('active');
                if (region.textContent.includes(categoryName)) {
                    region.classList.add('active');
                }
            });
            
            activitiesModal.classList.add('show');
        }
    }
    
    // Deneyim detayını aç
    function openExperienceDetail(experienceId) {
        // Deneyim detay sayfasına yönlendir
        window.location.href = `experience-detail.html?id=${experienceId}`;
    }
    
    // Sepete ekleme butonları
    function setupAddToCartButtons() {
        document.addEventListener('click', async function(e) {
            if (e.target.classList.contains('add-to-cart-btn')) {
                e.preventDefault();
                
                const experienceId = e.target.dataset.experienceId;
                const currentUser = api.getCurrentUser();
                
                if (!currentUser) {
                    showNotification('Sepete eklemek için giriş yapmalısınız', 'error');
                    return;
                }
                
                try {
                    await api.addToCart(experienceId, 1);
                    showNotification('Ürün sepete eklendi!', 'success');
                    
                    // Sepet badge'ini güncelle
                    if (window.updateCartBadge) {
                        window.updateCartBadge();
                    }
                } catch (error) {
                    console.error('Add to cart error:', error);
                    showNotification('Sepete eklenirken hata oluştu', 'error');
                }
            }
        });
    }
    
    // Arama fonksiyonu
    window.searchExperiences = async function(query) {
        try {
            const experiences = await api.getExperiences({ search: query });
            
            if (experiences.length === 0) {
                showNotification('Arama sonucu bulunamadı', 'info');
                return;
            }
            
            // Arama sonuçlarını göster (experiences sayfasına yönlendir)
            const searchParams = new URLSearchParams({ search: query });
            window.location.href = `experiences.html?${searchParams}`;
            
        } catch (error) {
            console.error('Search error:', error);
            showNotification('Arama sırasında hata oluştu', 'error');
        }
    };
    
    // Ana sayfa arama butonu
    const searchButton = document.querySelector('.gyg-search-button');
    const searchInput = document.querySelector('.gyg-search-input');
    
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                window.searchExperiences(query);
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = this.value.trim();
                if (query) {
                    window.searchExperiences(query);
                }
            }
        });
    }
    
    // Profesyonel arama sistemi entegrasyonu
    window.getSearchSuggestions = async function(query) {
        try {
            const experiences = await api.getExperiences({ search: query });
            return experiences.map(exp => exp.title).slice(0, 6);
        } catch (error) {
            console.error('Search suggestions error:', error);
            return [];
        }
    };
    
    // Popüler arama terimlerini al
    window.getPopularSearches = function() {
        return [
            'Kapadokya balon turu',
            'İstanbul Boğaz turu', 
            'Pamukkale termal',
            'Efes antik kenti',
            'Antalya tekne turu'
        ];
    };
    
    // Arama geçmişini yönet
    window.addToSearchHistory = function(query) {
        let history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        history = history.filter(item => item !== query);
        history.unshift(query);
        history = history.slice(0, 5); // Son 5 arama
        localStorage.setItem('searchHistory', JSON.stringify(history));
    };
    
    window.getSearchHistory = function() {
        return JSON.parse(localStorage.getItem('searchHistory') || '[]');
    };
    
    window.clearSearchHistory = function() {
        localStorage.removeItem('searchHistory');
    };
});
                <div class="gyg-category-icon">${icon}</div>
                <span class="gyg-category-name">${categoryName} (${experiences.length})</span>
            `;
            
            categoryCard.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = `experiences.html?category=${encodeURIComponent(categoryName)}`;
            });
            
            categoriesGrid.appendChild(categoryCard);
        });
    }
    
    // Destinations modalını güncelle
    function updateDestinationsModal(experiences) {
        const destinationsGrid = document.querySelector('#destinationsModal .destinations-grid-modal');
        if (!destinationsGrid) return;
        
        // Lokasyonlara göre grupla
        const locationMap = {};
        experiences.forEach(exp => {
            const location = exp.location || 'Diğer';
            if (!locationMap[location]) {
                locationMap[location] = [];
            }
            locationMap[location].push(exp);
        });
        
        // İlk 12 lokasyonu göster
        const locations = Object.keys(locationMap).slice(0, 12);
        
        destinationsGrid.innerHTML = locations.map(location => {
            const exps = locationMap[location];
            const icon = getLocationIcon(location);
            
            return `
                <a href="experiences.html?location=${encodeURIComponent(location)}" class="destination-item-modal">
                    <div class="destination-icon-modal">${icon}</div>
                    <div class="destination-info-modal">
                        <div class="destination-name-modal">${location} turları</div>
                        <div class="destination-description-modal">${exps.length} deneyim mevcut</div>
                    </div>
                </a>
            `;
        }).join('');
    }
    
    // Activities modalını güncelle
    function updateActivitiesModal(experiences) {
        const activitiesGrid = document.querySelector('#activitiesModal .destinations-grid-modal');
        if (!activitiesGrid) return;
        
        // Kategorilere göre grupla
        const categories = groupByCategory(experiences);
        
        // İlk 16 kategoriyi göster
        const categoryNames = Object.keys(categories).slice(0, 16);
        
        activitiesGrid.innerHTML = categoryNames.map(category => {
            const exps = categories[category];
            const icon = getCategoryIcon(category);
            
            return `
                <a href="experiences.html?category=${encodeURIComponent(category)}" class="destination-item-modal">
                    <div class="destination-icon-modal">${icon}</div>
                    <div class="destination-info-modal">
                        <div class="destination-name-modal">${category}</div>
                        <div class="destination-description-modal">${exps.length} aktivite mevcut</div>
                    </div>
                </a>
            `;
        }).join('');
    }
    
    // Lokasyon ikonu al
    function getLocationIcon(location) {
        const locationIcons = {
            'İstanbul': '🏙️',
            'Kapadokya': '🎈',
            'Antalya': '🏖️',
            'İzmir': '🏛️',
            'Nevşehir': '🎈',
            'Selçuk': '🏺',
            'Bodrum': '⛵',
            'Fethiye': '🌊',
            'Pamukkale': '💎',
            'Konya': '🕌'
        };
        
        return locationIcons[location] || '📍';
    }
    
    // Kategori ikonu al
    function getCategoryIcon(category) {
        const categoryIcons = {
            'Macera': '🏔️',
            'Kültür': '🏛️',
            'Tekne Turu': '🚤',
            'Yemek': '🍽️',
            'Doğa': '🌿',
            'Eğlence': '🎭',
            'Müze': '🖼️',
            'Wellness': '🧘‍♀️',
            'Spor': '⚽',
            'Sanat': '🎨',
            'Müzik': '🎵',
            'Dans': '💃',
            'Fotoğraf': '📸'
        };
        
        return categoryIcons[category] || '🎯';
    }
    
    // Sepete ekleme butonları
    function setupAddToCartButtons() {
        document.addEventListener('click', async function(e) {
            if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
                e.preventDefault();
                
                const button = e.target.classList.contains('add-to-cart-btn') ? e.target : e.target.closest('.add-to-cart-btn');
                const experienceId = button.dataset.experienceId;
                
                if (!experienceId) {
                    showNotification('Deneyim ID bulunamadı', 'error');
                    return;
                }
                
                // Kullanıcı giriş kontrolü
                if (!api.isAuthenticated()) {
                    showNotification('Sepete eklemek için giriş yapmalısınız', 'warning');
                    // Login modalını aç
                    if (typeof openLoginModal === 'function') {
                        openLoginModal();
                    }
                    return;
                }
                
                try {
                    // Loading durumu
                    const originalText = button.textContent;
                    button.textContent = 'Ekleniyor...';
                    button.disabled = true;
                    
                    // Sepete ekle
                    await api.addToCart(experienceId, 1);
                    
                    // Başarı mesajı
                    showNotification('Deneyim sepete eklendi!', 'success');
                    
                    // Sepet badge'ini güncelle
                    if (typeof updateCartBadge === 'function') {
                        updateCartBadge();
                    }
                    
                    // Button'u geri yükle
                    button.textContent = 'Sepete Eklendi ✓';
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                    }, 2000);
                    
                } catch (error) {
                    console.error('Add to cart error:', error);
                    showNotification('Sepete eklenirken hata oluştu', 'error');
                    
                    // Button'u geri yükle
                    button.textContent = originalText;
                    button.disabled = false;
                }
            }
        });
    }
    
    // Arama fonksiyonları
    function setupSearchFunctionality() {
        const searchInput = document.getElementById('main-search');
        const searchButton = document.querySelector('.gyg-search-button');
        const suggestionsContainer = document.getElementById('search-suggestions');
        
        if (!searchInput) return;
        
        // Arama önerileri
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length < 2) {
                hideSuggestions();
                return;
            }
            
            searchTimeout = setTimeout(() => {
                showSearchSuggestions(query);
            }, 300);
        });
        
        // Arama butonu
        if (searchButton) {
            searchButton.addEventListener('click', function() {
                performSearch();
            });
        }
        
        // Enter tuşu ile arama
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
        
        // Dışarı tıklayınca önerileri gizle
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.gyg-search-container')) {
                hideSuggestions();
            }
        });
    }
    
    // Arama önerilerini göster
    async function showSearchSuggestions(query) {
        const suggestionsContainer = document.getElementById('search-suggestions');
        if (!suggestionsContainer) return;
        
        try {
            const experiences = await api.getExperiences({ search: query });
            
            if (experiences.length === 0) {
                hideSuggestions();
                return;
            }
            
            const suggestions = experiences.slice(0, 5).map(exp => `
                <div class="suggestion-item" data-experience-id="${exp.id}">
                    <strong>${exp.title}</strong><br>
                    <small>${exp.location} • ${exp.price} ₺</small>
                </div>
            `).join('');
            
            suggestionsContainer.innerHTML = suggestions;
            suggestionsContainer.classList.add('show');
            
            // Öneri tıklama
            suggestionsContainer.addEventListener('click', function(e) {
                const suggestionItem = e.target.closest('.suggestion-item');
                if (suggestionItem) {
                    const experienceId = suggestionItem.dataset.experienceId;
                    window.location.href = `experience-detail.html?id=${experienceId}`;
                }
            });
            
        } catch (error) {
            console.error('Search suggestions error:', error);
            hideSuggestions();
        }
    }
    
    // Önerileri gizle
    function hideSuggestions() {
        const suggestionsContainer = document.getElementById('search-suggestions');
        if (suggestionsContainer) {
            suggestionsContainer.classList.remove('show');
        }
    }
    
    // Arama yap
    function performSearch() {
        const searchInput = document.getElementById('main-search');
        if (!searchInput) return;
        
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `experiences.html?search=${encodeURIComponent(query)}`;
        }
    }
    
    // Hızlı filtreleri ayarla
    function setupQuickFilters() {
        const quickFilters = document.querySelectorAll('.quick-filter');
        
        quickFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Aktif filtreyi temizle
                quickFilters.forEach(f => f.classList.remove('active'));
                
                // Bu filtreyi aktif yap
                this.classList.add('active');
                
                // Filtreye göre yönlendir
                const filterType = this.dataset.filter;
                
                switch (filterType) {
                    case 'all':
                        window.location.href = 'experiences.html';
                        break;
                    case 'popular':
                        window.location.href = 'experiences.html?sort=popular';
                        break;
                    case 'new':
                        window.location.href = 'experiences.html?sort=newest';
                        break;
                    case 'discount':
                        window.location.href = 'experiences.html?discount=true';
                        break;
                    case 'today':
                        const today = new Date().toISOString().split('T')[0];
                        window.location.href = `experiences.html?date=${today}`;
                        break;
                }
            });
        });
    }
    
    // Arama ve filtre fonksiyonlarını başlat
    setupSearchFunctionality();
    setupQuickFilters();
    
    console.log('✅ Experiences Loader tamamlandı');
});

// Global fonksiyonlar
window.loadExperiences = async function() {
    if (typeof api !== 'undefined') {
        try {
            const experiences = await api.getExperiences();
            console.log('Loaded experiences:', experiences.length);
            return experiences;
        } catch (error) {
            console.error('Load experiences error:', error);
            return [];
        }
    }
    return [];
};

// Bildirim sistemi (eğer yoksa)
if (typeof showNotification === 'undefined') {
    window.showNotification = function(message, type = 'info') {
        console.log(`${type.toUpperCase()}: ${message}`);
        
        // Basit bildirim oluştur
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#dc3545' : type === 'success' ? '#28a745' : '#17a2b8'};
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            z-index: 10000;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    };
}