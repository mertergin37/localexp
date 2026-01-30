// Çoklu Dil Desteği - Sadece TL Para Birimi

// Dil verileri
const languages = {
    tr: {
        code: 'tr',
        name: 'Türkçe',
        flag: '🇹🇷',
        display: 'TR',
        translations: {
            // Navigation
            'destinations': 'Görülecek yerler',
            'experiences': 'Yapılacak Şeyler',
            'inspiration': 'Gezi İlhamı',
            'wishlist': 'İstek listesi',
            'cart': 'Sepet',
            'login': 'Giriş Yap',
            'supplier_login': 'Tedarikçi Girişi',
            
            // Hero Section
            'hero_title': 'Yerel deneyimleri keşfedin ve rezervasyon yapın',
            'hero_subtitle': 'Türkiye\'nin en güzel yerlerinde unutulmaz anılar biriktirin',
            'search_placeholder': 'Nereye gitmek istiyorsunuz?',
            'search_button': 'Ara',
            
            // Categories
            'adventure': 'Macera Turları',
            'culture': 'Kültür Turları',
            'food': 'Yemek Deneyimleri',
            'nature': 'Doğa Turları',
            'luxury': 'Lüks Deneyimler',
            'family': 'Aile Turları',
            
            // Common
            'book_now': 'Rezervasyon Yap',
            'view_details': 'Detayları Gör',
            'per_person': 'kişi başı',
            'from': 'başlayan fiyatlarla',
            'rating': 'puan',
            'reviews': 'yorum',
            'currency': 'TRY ₺'
        }
    },
    en: {
        code: 'en',
        name: 'English',
        flag: '🇺🇸',
        display: 'EN',
        translations: {
            // Navigation
            'destinations': 'Destinations',
            'experiences': 'Things to Do',
            'inspiration': 'Travel Inspiration',
            'wishlist': 'Wishlist',
            'cart': 'Cart',
            'login': 'Sign In',
            'supplier_login': 'Supplier Login',
            
            // Hero Section
            'hero_title': 'Discover local experiences and make reservations',
            'hero_subtitle': 'Create unforgettable memories in Turkey\'s most beautiful places',
            'search_placeholder': 'Where do you want to go?',
            'search_button': 'Search',
            
            // Categories
            'adventure': 'Adventure Tours',
            'culture': 'Cultural Tours',
            'food': 'Food Experiences',
            'nature': 'Nature Tours',
            'luxury': 'Luxury Experiences',
            'family': 'Family Tours',
            
            // Common
            'book_now': 'Book Now',
            'view_details': 'View Details',
            'per_person': 'per person',
            'from': 'from',
            'rating': 'rating',
            'reviews': 'reviews',
            'currency': 'TRY ₺'
        }
    },
    es: {
        code: 'es',
        name: 'Español',
        flag: '🇪🇸',
        display: 'ES',
        translations: {
            // Navigation
            'destinations': 'Destinos',
            'experiences': 'Qué hacer',
            'inspiration': 'Inspiración de viaje',
            'wishlist': 'Lista de deseos',
            'cart': 'Carrito',
            'login': 'Iniciar sesión',
            'supplier_login': 'Acceso proveedor',
            
            // Hero Section
            'hero_title': 'Descubre experiencias locales y haz reservas',
            'hero_subtitle': 'Crea recuerdos inolvidables en los lugares más hermosos de Turquía',
            'search_placeholder': '¿Dónde quieres ir?',
            'search_button': 'Buscar',
            
            // Categories
            'adventure': 'Tours de aventura',
            'culture': 'Tours culturales',
            'food': 'Experiencias gastronómicas',
            'nature': 'Tours de naturaleza',
            'luxury': 'Experiencias de lujo',
            'family': 'Tours familiares',
            
            // Common
            'book_now': 'Reservar ahora',
            'view_details': 'Ver detalles',
            'per_person': 'por persona',
            'from': 'desde',
            'rating': 'calificación',
            'reviews': 'reseñas',
            'currency': 'TRY ₺'
        }
    },
    zh: {
        code: 'zh',
        name: '中文',
        flag: '🇨🇳',
        display: 'ZH',
        translations: {
            // Navigation
            'destinations': '目的地',
            'experiences': '体验活动',
            'inspiration': '旅行灵感',
            'wishlist': '愿望清单',
            'cart': '购物车',
            'login': '登录',
            'supplier_login': '供应商登录',
            
            // Hero Section
            'hero_title': '发现当地体验并进行预订',
            'hero_subtitle': '在土耳其最美丽的地方创造难忘的回忆',
            'search_placeholder': '您想去哪里？',
            'search_button': '搜索',
            
            // Categories
            'adventure': '冒险之旅',
            'culture': '文化之旅',
            'food': '美食体验',
            'nature': '自然之旅',
            'luxury': '奢华体验',
            'family': '家庭之旅',
            
            // Common
            'book_now': '立即预订',
            'view_details': '查看详情',
            'per_person': '每人',
            'from': '起价',
            'rating': '评分',
            'reviews': '评论',
            'currency': 'TRY ₺'
        }
    },
    ja: {
        code: 'ja',
        name: '日本語',
        flag: '🇯🇵',
        display: 'JA',
        translations: {
            // Navigation
            'destinations': '目的地',
            'experiences': 'アクティビティ',
            'inspiration': '旅行のインスピレーション',
            'wishlist': 'ウィッシュリスト',
            'cart': 'カート',
            'login': 'ログイン',
            'supplier_login': 'サプライヤーログイン',
            
            // Hero Section
            'hero_title': '地元の体験を発見して予約しよう',
            'hero_subtitle': 'トルコの最も美しい場所で忘れられない思い出を作りましょう',
            'search_placeholder': 'どこに行きたいですか？',
            'search_button': '検索',
            
            // Categories
            'adventure': 'アドベンチャーツアー',
            'culture': '文化ツアー',
            'food': 'グルメ体験',
            'nature': 'ネイチャーツアー',
            'luxury': 'ラグジュアリー体験',
            'family': 'ファミリーツアー',
            
            // Common
            'book_now': '今すぐ予約',
            'view_details': '詳細を見る',
            'per_person': '一人当たり',
            'from': '〜から',
            'rating': '評価',
            'reviews': 'レビュー',
            'currency': 'TRY ₺'
        }
    },
    it: {
        code: 'it',
        name: 'Italiano',
        flag: '🇮🇹',
        display: 'IT',
        translations: {
            // Navigation
            'destinations': 'Destinazioni',
            'experiences': 'Cosa fare',
            'inspiration': 'Ispirazione di viaggio',
            'wishlist': 'Lista dei desideri',
            'cart': 'Carrello',
            'login': 'Accedi',
            'supplier_login': 'Accesso fornitore',
            
            // Hero Section
            'hero_title': 'Scopri esperienze locali e prenota',
            'hero_subtitle': 'Crea ricordi indimenticabili nei luoghi più belli della Turchia',
            'search_placeholder': 'Dove vuoi andare?',
            'search_button': 'Cerca',
            
            // Categories
            'adventure': 'Tour avventura',
            'culture': 'Tour culturali',
            'food': 'Esperienze gastronomiche',
            'nature': 'Tour natura',
            'luxury': 'Esperienze di lusso',
            'family': 'Tour famiglia',
            
            // Common
            'book_now': 'Prenota ora',
            'view_details': 'Vedi dettagli',
            'per_person': 'a persona',
            'from': 'da',
            'rating': 'valutazione',
            'reviews': 'recensioni',
            'currency': 'TRY ₺'
        }
    },
    de: {
        code: 'de',
        name: 'Deutsch',
        flag: '🇩🇪',
        display: 'DE',
        translations: {
            // Navigation
            'destinations': 'Reiseziele',
            'experiences': 'Aktivitäten',
            'inspiration': 'Reiseinspiration',
            'wishlist': 'Wunschliste',
            'cart': 'Warenkorb',
            'login': 'Anmelden',
            'supplier_login': 'Anbieter-Login',
            
            // Hero Section
            'hero_title': 'Entdecke lokale Erlebnisse und buche',
            'hero_subtitle': 'Schaffe unvergessliche Erinnerungen an den schönsten Orten der Türkei',
            'search_placeholder': 'Wohin möchten Sie reisen?',
            'search_button': 'Suchen',
            
            // Categories
            'adventure': 'Abenteuertouren',
            'culture': 'Kulturtouren',
            'food': 'Kulinarische Erlebnisse',
            'nature': 'Naturtouren',
            'luxury': 'Luxus-Erlebnisse',
            'family': 'Familientouren',
            
            // Common
            'book_now': 'Jetzt buchen',
            'view_details': 'Details anzeigen',
            'per_person': 'pro Person',
            'from': 'ab',
            'rating': 'Bewertung',
            'reviews': 'Bewertungen',
            'currency': 'TRY ₺'
        }
    },
    fr: {
        code: 'fr',
        name: 'Français',
        flag: '🇫🇷',
        display: 'FR',
        translations: {
            // Navigation
            'destinations': 'Destinations',
            'experiences': 'Que faire',
            'inspiration': 'Inspiration voyage',
            'wishlist': 'Liste de souhaits',
            'cart': 'Panier',
            'login': 'Se connecter',
            'supplier_login': 'Connexion fournisseur',
            
            // Hero Section
            'hero_title': 'Découvrez des expériences locales et réservez',
            'hero_subtitle': 'Créez des souvenirs inoubliables dans les plus beaux endroits de Turquie',
            'search_placeholder': 'Où voulez-vous aller?',
            'search_button': 'Rechercher',
            
            // Categories
            'adventure': 'Tours d\'aventure',
            'culture': 'Tours culturels',
            'food': 'Expériences culinaires',
            'nature': 'Tours nature',
            'luxury': 'Expériences de luxe',
            'family': 'Tours famille',
            
            // Common
            'book_now': 'Réserver maintenant',
            'view_details': 'Voir les détails',
            'per_person': 'par personne',
            'from': 'à partir de',
            'rating': 'note',
            'reviews': 'avis',
            'currency': 'TRY ₺'
        }
    },
    ar: {
        code: 'ar',
        name: 'العربية',
        flag: '🇦🇪',
        display: 'AR',
        translations: {
            // Navigation
            'destinations': 'الوجهات',
            'experiences': 'الأنشطة',
            'inspiration': 'إلهام السفر',
            'wishlist': 'قائمة الأمنيات',
            'cart': 'السلة',
            'login': 'تسجيل الدخول',
            'supplier_login': 'دخول المورد',
            
            // Hero Section
            'hero_title': 'اكتشف التجارب المحلية واحجز',
            'hero_subtitle': 'اصنع ذكريات لا تُنسى في أجمل أماكن تركيا',
            'search_placeholder': 'أين تريد أن تذهب؟',
            'search_button': 'بحث',
            
            // Categories
            'adventure': 'جولات المغامرة',
            'culture': 'الجولات الثقافية',
            'food': 'تجارب الطعام',
            'nature': 'جولات الطبيعة',
            'luxury': 'التجارب الفاخرة',
            'family': 'جولات العائلة',
            
            // Common
            'book_now': 'احجز الآن',
            'view_details': 'عرض التفاصيل',
            'per_person': 'للشخص الواحد',
            'from': 'ابتداءً من',
            'rating': 'التقييم',
            'reviews': 'المراجعات',
            'currency': 'TRY ₺'
        }
    }
};

let currentLanguage = 'tr';

// Sayfa yüklendiğinde - Sadece ana sayfada çalış
document.addEventListener('DOMContentLoaded', function() {
    // Sadece ana sayfada dil değiştirici çalışsın
    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        console.log('Language switcher disabled - not on homepage');
        return;
    }
    
    console.log('Language switcher loaded'); // Debug
    
    // Dil butonuna event listener ekle
    const languageBtn = document.getElementById('language-btn');
    const languageModal = document.getElementById('languageModal');
    const modalClose = document.getElementById('language-modal-close');
    
    console.log('Elements found:', {
        languageBtn: !!languageBtn,
        languageModal: !!languageModal,
        modalClose: !!modalClose
    }); // Debug
    
    if (languageBtn && languageModal) {
        // Butona tıklama eventi - Modal aç
        languageBtn.addEventListener('click', function(e) {
            console.log('Language button clicked'); // Debug
            e.preventDefault();
            e.stopPropagation();
            languageModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
        
        // Modal kapatma eventi
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                console.log('Modal close clicked'); // Debug
                languageModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            });
        }
        
        // Modal dışına tıklayınca kapat
        languageModal.addEventListener('click', function(e) {
            if (e.target === languageModal) {
                console.log('Modal overlay clicked'); // Debug
                languageModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
        
        // Dil seçeneklerine tıklama eventi
        const languageItems = languageModal.querySelectorAll('.language-item');
        console.log('Language items found:', languageItems.length); // Debug
        
        languageItems.forEach(item => {
            item.addEventListener('click', function() {
                console.log('Language item clicked:', this.getAttribute('data-lang')); // Debug
                const langCode = this.getAttribute('data-lang');
                const langData = languages[langCode];
                if (langData) {
                    // Seçili dili güncelle
                    updateLanguageSelection(langCode);
                    changeLanguage(langCode, langData.display);
                    
                    // Modal'ı kapat
                    languageModal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            });
        });
        
        // ESC tuşu ile kapat
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && languageModal.classList.contains('show')) {
                console.log('ESC pressed'); // Debug
                languageModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Kaydedilmiş dili yükle
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'tr';
    if (savedLanguage !== 'tr') {
        changeLanguage(savedLanguage, languages[savedLanguage].display);
    }
    
    // Seçili dili vurgula
    updateLanguageSelection(savedLanguage);
    
    // Profesyonel arama sistemini başlat
    initializeSearchSystem();
});

// Dil değiştir
function changeLanguage(langCode, displayText) {
    currentLanguage = langCode;
    
    // Dropdown'ı kapat
    const dropdown = document.getElementById('language-dropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
    
    // Seçili dili güncelle - Para birimi her zaman TRY ₺
    const currentLangElement = document.getElementById('current-language');
    if (currentLangElement) {
        currentLangElement.textContent = `${displayText}/TRY ₺`;
    }
    
    // Dili kaydet
    localStorage.setItem('selectedLanguage', langCode);
    
    // Sayfayı çevir
    translatePage(langCode);
    
    // Seçili dili vurgula
    updateLanguageSelection(langCode);
    
    // Bildirim göster
    showNotification(langCode);
}

// Seçili dili vurgula (Modal için)
function updateLanguageSelection(langCode) {
    // Tüm dil itemlarından selected class'ını ve check işaretini kaldır
    document.querySelectorAll('.language-item').forEach(item => {
        item.classList.remove('selected');
        const checkElement = item.querySelector('.language-check');
        if (checkElement) {
            checkElement.textContent = '';
        }
    });
    
    // Seçili dile selected class'ı ve check işareti ekle
    const selectedItem = document.querySelector(`[data-lang="${langCode}"]`);
    if (selectedItem) {
        selectedItem.classList.add('selected');
        const checkElement = selectedItem.querySelector('.language-check');
        if (checkElement) {
            checkElement.textContent = '✓';
        }
    }
}

// Bildirim göster - Sadece ana sayfada
function showNotification(langCode) {
    // Sadece ana sayfada bildirim göster
    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        return;
    }
    
    const langName = languages[langCode].name;
    const message = langCode === 'tr' ? `Dil ${langName} olarak değiştirildi` : `Language changed to ${langName}`;
    
    // Mevcut bildirimi kaldır
    const existingNotification = document.querySelector('.language-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Yeni bildirim oluştur
    const notification = document.createElement('div');
    notification.className = 'language-notification success';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Bildirimi göster
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // 3 saniye sonra gizle
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Sayfayı çevir
function translatePage(langCode) {
    const lang = languages[langCode];
    if (!lang) return;
    
    const translations = lang.translations;
    
    // Data-translate attribute'u olan elementleri çevir
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[key]) {
            if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'search')) {
                element.placeholder = translations[key];
            } else {
                element.textContent = translations[key];
            }
        }
    });
    
    // RTL desteği (Arapça için)
    if (langCode === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', langCode);
    }
}

// Mevcut dili al
function getCurrentLanguage() {
    return currentLanguage;
}

// Çeviri al
function getTranslation(key) {
    const lang = languages[currentLanguage];
    return lang && lang.translations[key] ? lang.translations[key] : key;
}

// Arama önerileri
const searchSuggestions = [
    'Kapadokya balon turu',
    'İstanbul Boğaz turu',
    'Pamukkale termal',
    'Efes antik kenti',
    'Antalya tekne turu',
    'Safranbolu tarihi evler',
    'Nemrut Dağı gün doğumu',
    'Fethiye yamaç paraşütü',
    'Konya Mevlana müzesi',
    'Bodrum sualtı müzesi',
    'Çanakkale Gelibolu',
    'Trabzon Uzungöl',
    'Mardin tarihi sokaklar',
    'Göreme açık hava müzesi',
    'Hierapolis antik kenti',
    'Aspendos antik tiyatro',
    'Sumela Manastırı',
    'Hasankeyf tarihi',
    'Olympos antik kenti',
    'Pergamon antik kenti'
];

// Profesyonel arama sistemi
function initializeSearchSystem() {
    const searchInput = document.getElementById('main-search');
    const searchSuggestionsDiv = document.getElementById('search-suggestions');
    const searchButton = document.querySelector('.gyg-search-button');
    const quickFilters = document.querySelectorAll('.quick-filter');
    
    if (!searchInput || !searchSuggestionsDiv) return;
    
    // Arama input eventi
    searchInput.addEventListener('input', async function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length >= 2) {
            // Önce statik önerilerden filtrele
            let filteredSuggestions = searchSuggestions.filter(suggestion => 
                suggestion.toLowerCase().includes(query)
            );
            
            // API'den dinamik öneriler al (eğer mevcut ise)
            if (window.getSearchSuggestions) {
                try {
                    const dynamicSuggestions = await window.getSearchSuggestions(query);
                    filteredSuggestions = [...new Set([...filteredSuggestions, ...dynamicSuggestions])];
                } catch (error) {
                    console.error('Dynamic suggestions error:', error);
                }
            }
            
            showSearchSuggestions(filteredSuggestions.slice(0, 6), query);
        } else {
            hideSearchSuggestions();
        }
    });
    
    // Focus eventi - popüler önerileri göster
    searchInput.addEventListener('focus', function() {
        if (this.value.trim() === '') {
            // Popüler aramalar ve geçmiş
            const popularSearches = window.getPopularSearches ? window.getPopularSearches() : searchSuggestions.slice(0, 5);
            const searchHistory = window.getSearchHistory ? window.getSearchHistory() : [];
            
            showSearchSuggestions(popularSearches, '', searchHistory);
        }
    });
    
    // Blur eventi - önerileri gizle (gecikme ile)
    searchInput.addEventListener('blur', function() {
        setTimeout(() => {
            hideSearchSuggestions();
        }, 200);
    });
    
    // Arama butonu eventi
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            performSearch();
        });
    }
    
    // Enter tuşu eventi
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });
    
    // Hızlı filtreler
    quickFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Aktif filtreyi güncelle
            quickFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            // Filtreyi uygula
            const filterType = this.dataset.filter;
            applyQuickFilter(filterType);
        });
    });
    
    // Dış tıklama ile önerileri kapat
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchSuggestionsDiv.contains(e.target)) {
            hideSearchSuggestions();
        }
    });
}

// Arama önerilerini göster
function showSearchSuggestions(suggestions, query = '', history = []) {
    const searchSuggestionsDiv = document.getElementById('search-suggestions');
    if (!searchSuggestionsDiv) return;
    
    if (suggestions.length === 0 && history.length === 0) {
        hideSearchSuggestions();
        return;
    }
    
    searchSuggestionsDiv.innerHTML = '';
    
    // Arama geçmişi göster (sadece focus durumunda)
    if (query === '' && history.length > 0) {
        const historySection = document.createElement('div');
        historySection.className = 'search-history';
        historySection.innerHTML = `
            <h4>
                <span class="history-icon">🕒</span>
                Son Aramalar
                <button class="clear-history" onclick="clearSearchHistoryAndRefresh()">Temizle</button>
            </h4>
        `;
        
        history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <span class="history-icon">🕒</span>
                <span>${item}</span>
            `;
            
            historyItem.addEventListener('click', function() {
                selectSuggestion(item);
            });
            
            historySection.appendChild(historyItem);
        });
        
        searchSuggestionsDiv.appendChild(historySection);
    }
    
    // Popüler aramalar (sadece focus durumunda)
    if (query === '' && window.getPopularSearches) {
        const popularSection = document.createElement('div');
        popularSection.className = 'popular-searches';
        popularSection.innerHTML = `
            <h4>🔥 Popüler Aramalar</h4>
            <div class="popular-tags"></div>
        `;
        
        const tagsContainer = popularSection.querySelector('.popular-tags');
        const popularSearches = window.getPopularSearches();
        
        popularSearches.forEach(search => {
            const tag = document.createElement('span');
            tag.className = 'popular-tag';
            tag.textContent = search;
            tag.addEventListener('click', function() {
                selectSuggestion(search);
            });
            tagsContainer.appendChild(tag);
        });
        
        searchSuggestionsDiv.appendChild(popularSection);
    }
    
    // Arama önerileri
    if (suggestions.length > 0) {
        if (query !== '') {
            const countDiv = document.createElement('div');
            countDiv.className = 'search-results-count';
            countDiv.textContent = `${suggestions.length} öneri bulundu`;
            searchSuggestionsDiv.appendChild(countDiv);
        }
        
        suggestions.forEach(suggestion => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            
            // Arama terimini vurgula
            if (query) {
                const highlightedText = suggestion.replace(
                    new RegExp(query, 'gi'), 
                    `<span class="highlight">$&</span>`
                );
                suggestionItem.innerHTML = highlightedText;
            } else {
                suggestionItem.textContent = suggestion;
            }
            
            suggestionItem.addEventListener('click', function() {
                selectSuggestion(suggestion);
            });
            
            searchSuggestionsDiv.appendChild(suggestionItem);
        });
    }
    
    searchSuggestionsDiv.classList.add('show');
}

// Arama önerilerini gizle
function hideSearchSuggestions() {
    const searchSuggestionsDiv = document.getElementById('search-suggestions');
    if (searchSuggestionsDiv) {
        searchSuggestionsDiv.classList.remove('show');
    }
}

// Öneri seç
function selectSuggestion(suggestion) {
    const searchInput = document.getElementById('main-search');
    if (searchInput) {
        searchInput.value = suggestion;
        hideSearchSuggestions();
        performSearch();
    }
}

// Arama yap
function performSearch() {
    const searchInput = document.getElementById('main-search');
    if (!searchInput) return;
    
    const query = searchInput.value.trim();
    if (query) {
        // Arama geçmişine ekle
        if (window.addToSearchHistory) {
            window.addToSearchHistory(query);
        }
        
        // Experiences sayfasına yönlendir
        const searchParams = new URLSearchParams({ search: query });
        window.location.href = `experiences.html?${searchParams}`;
    }
}

// Arama geçmişini temizle ve yenile
function clearSearchHistoryAndRefresh() {
    if (window.clearSearchHistory) {
        window.clearSearchHistory();
    }
    
    // Önerileri yenile
    const searchInput = document.getElementById('main-search');
    if (searchInput && searchInput === document.activeElement) {
        const popularSearches = window.getPopularSearches ? window.getPopularSearches() : searchSuggestions.slice(0, 5);
        showSearchSuggestions(popularSearches, '', []);
    }
}

// Hızlı filtre uygula
function applyQuickFilter(filterType) {
    let filterParams = {};
    
    switch (filterType) {
        case 'popular':
            filterParams.sort = 'popular';
            break;
        case 'new':
            filterParams.sort = 'newest';
            break;
        case 'discount':
            filterParams.discount = 'true';
            break;
        case 'today':
            filterParams.available_today = 'true';
            break;
        case 'all':
        default:
            // Tüm filtreler
            break;
    }
    
    // Eğer 'all' değilse experiences sayfasına yönlendir
    if (filterType !== 'all') {
        const searchParams = new URLSearchParams(filterParams);
        window.location.href = `experiences.html?${searchParams}`;
    }
}