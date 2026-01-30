// Filters and Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Tedarikçi ürünlerini yükle
    loadAgentProducts();
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('exp-search');
    const searchButton = document.querySelector('.search-btn-exp');

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            filterExperiences(filterValue);
        });
    });

    // Search functionality
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const experienceCards = document.querySelectorAll('.experience-card');
        
        experienceCards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const description = card.querySelector('.card-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm) || searchTerm === '') {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Search event listeners
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        searchInput.addEventListener('input', performSearch);
    }
});

// Tedarikçi ürünlerini yükle ve göster
function loadAgentProducts() {
    const products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const activeProducts = products.filter(product => product.status === 'active' && product.availableQuota > 0);
    
    if (activeProducts.length > 0) {
        displayProducts(activeProducts);
    }
}

// Ürünleri göster
function displayProducts(products) {
    const experiencesGrid = document.querySelector('.experiences-grid');
    
    if (!experiencesGrid) return;
    
    // Mevcut kartları temizle (statik olanları koru)
    const dynamicCards = experiencesGrid.querySelectorAll('.experience-card.dynamic');
    dynamicCards.forEach(card => card.remove());
    
    // Yeni ürün kartlarını ekle
    products.forEach(product => {
        const card = createProductCard(product);
        experiencesGrid.appendChild(card);
    });
}

// Ürün kartı oluştur
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'experience-card dynamic';
    card.setAttribute('data-category', getCategoryMapping(product.category));
    
    // Kategori ikonunu belirle
    const categoryIcon = getCategoryIcon(product.category);
    
    // Ortalama puan hesapla
    const averageRating = product.reviews && product.reviews.length > 0 
        ? (product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1)
        : '4.5'; // Varsayılan puan
    
    card.innerHTML = `
        <div class="card-image">
            <div class="placeholder-image">${categoryIcon}</div>
            <div class="card-badge">Yeni</div>
        </div>
        <div class="card-content">
            <div class="card-header">
                <h3 class="card-title">${product.title}</h3>
                <div class="card-rating">
                    <span class="rating-stars">★★★★★</span>
                    <span class="rating-score">${averageRating}</span>
                    <span class="rating-count">(${product.reviews ? product.reviews.length : 0})</span>
                </div>
            </div>
            <p class="card-description">${product.description.substring(0, 120)}...</p>
            <div class="card-details">
                <div class="detail-item">
                    <span class="detail-icon">📍</span>
                    <span>${product.city}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-icon">⏱️</span>
                    <span>${product.duration}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-icon">👥</span>
                    <span>${product.availableQuota} kişi kaldı</span>
                </div>
            </div>
            <div class="card-footer">
                <div class="price-info">
                    <span class="price">₺${product.price.toLocaleString()}</span>
                    <span class="price-unit">kişi başı</span>
                </div>
                <button class="book-btn" onclick="bookExperience('${product.title}', ${product.price})">
                    Rezervasyon Yap
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Kategori mapping
function getCategoryMapping(category) {
    const mapping = {
        'macera': 'adventure',
        'kultur': 'culture', 
        'yemek': 'food',
        'doga': 'nature',
        'luxury': 'luxury',
        'family': 'family'
    };
    return mapping[category] || 'adventure';
}

// Kategori ikonu
function getCategoryIcon(category) {
    const icons = {
        'macera': '🏔️',
        'kultur': '🏛️',
        'yemek': '🍽️',
        'doga': '🌿',
        'luxury': '💎',
        'family': '👨‍👩‍👧‍👦'
    };
    return icons[category] || '🎯';
}

// Deneyimleri filtrele
function filterExperiences(filterValue) {
    const experienceCards = document.querySelectorAll('.experience-card');
    
    experienceCards.forEach(card => {
        if (filterValue === 'all') {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease';
        } else {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Rezervasyon yap fonksiyonu
function bookExperience(experienceName, price) {
    // Booking data oluştur
    const bookingData = {
        experienceName: experienceName,
        price: price,
        bookingId: 'BK' + Date.now(),
        step: 1
    };
    
    // Local storage'a kaydet
    localStorage.setItem('currentBooking', JSON.stringify(bookingData));
    
    // Booking sayfasına yönlendir
    window.location.href = 'booking-form.html';
}

// Add fade in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);