// Destinasyon gösterme/gizleme işlevselliği
document.addEventListener('DOMContentLoaded', function() {
    const showMoreBtn = document.getElementById('show-more-btn');
    const moreDestinations = document.getElementById('more-destinations');
    let isExpanded = false;

    if (showMoreBtn && moreDestinations) {
        showMoreBtn.addEventListener('click', function() {
            if (!isExpanded) {
                // Daha fazla destinasyonu göster
                moreDestinations.classList.remove('hidden');
                moreDestinations.style.display = 'grid';
                showMoreBtn.textContent = 'Daha Az Göster';
                isExpanded = true;
                
                // Smooth scroll animasyonu
                moreDestinations.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                // Destinasyonları gizle
                moreDestinations.classList.add('hidden');
                moreDestinations.style.display = 'none';
                showMoreBtn.textContent = 'Tüm Destinasyonları Gör (50+)';
                isExpanded = false;
                
                // Yukarı scroll
                showMoreBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
});

// Destinasyon kartları için hover efektleri
document.addEventListener('DOMContentLoaded', function() {
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Destinasyon arama işlevselliği
function searchDestinations() {
    const searchInput = document.getElementById('destination-search');
    const destinationCards = document.querySelectorAll('.destination-card');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            destinationCards.forEach(card => {
                const destinationName = card.querySelector('h3').textContent.toLowerCase();
                const destinationInfo = card.querySelector('p').textContent.toLowerCase();
                
                if (destinationName.includes(searchTerm) || destinationInfo.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.3s ease-in';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Sonuç sayısını güncelle
            updateDestinationCount();
        });
    }
}

function updateDestinationCount() {
    const visibleCards = document.querySelectorAll('.destination-card[style*="block"], .destination-card:not([style*="none"])');
    const resultCount = visibleCards.length;
    
    // Sonuç sayısını göster (eğer element varsa)
    const resultCountElement = document.getElementById('destination-count');
    if (resultCountElement) {
        resultCountElement.textContent = `${resultCount} destinasyon bulundu`;
    }
}

// Sayfa yüklendiğinde arama işlevselliğini başlat
document.addEventListener('DOMContentLoaded', searchDestinations);