// Booking Success Page - Complete Implementation
document.addEventListener('DOMContentLoaded', function() {
    // Load booking data and display success information
    loadSuccessData();
    
    // Load related experiences
    loadRelatedExperiences();
    
    // Clean up sensitive data
    cleanupBookingData();
});

// Load success data from localStorage
function loadSuccessData() {
    const bookingData = localStorage.getItem('currentBooking');
    
    if (!bookingData) {
        // Eğer booking data yoksa ana sayfaya yönlendir
        window.location.href = 'index.html';
        return;
    }
    
    const booking = JSON.parse(bookingData);
    
    // Experience information
    updateElement('success-experience-name', booking.experienceName || 'Deneyim');
    updateElement('success-date', formatDate(booking.date) || 'Tarih belirtilmemiş');
    updateElement('success-guests', `${booking.guests || 1} kişi`);
    updateElement('success-booking-id', booking.bookingId || generateBookingId());
    
    // Customer information
    if (booking.customerData) {
        const customer = booking.customerData;
        updateElement('success-customer-name', `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || 'Müşteri');
        updateElement('success-customer-email', customer.email || 'E-posta belirtilmemiş');
        updateElement('success-customer-phone', customer.phone || 'Telefon belirtilmemiş');
    }
    
    // Payment information
    updateElement('success-total-price', `${(booking.totalPrice || 0).toLocaleString('tr-TR')} ₺`);
    updateElement('success-payment-method', booking.paymentMethod || 'Kredi Kartı');
    
    // Contact information
    if (booking.contactPhone) {
        updateElement('contact-phone', booking.contactPhone);
    }
    
    // Store booking for ticket download
    window.currentBooking = booking;
}

// Load related experiences
async function loadRelatedExperiences() {
    try {
        const experiences = await api.getExperiences();
        const relatedGrid = document.getElementById('related-experiences-grid');
        
        if (!relatedGrid || !experiences.length) return;
        
        // Show 3 random experiences
        const shuffled = experiences.sort(() => 0.5 - Math.random());
        const related = shuffled.slice(0, 3);
        
        relatedGrid.innerHTML = '';
        
        related.forEach(experience => {
            const card = createRelatedExperienceCard(experience);
            relatedGrid.appendChild(card);
        });
        
    } catch (error) {
        console.error('Error loading related experiences:', error);
    }
}

// Create related experience card
function createRelatedExperienceCard(experience) {
    const card = document.createElement('div');
    card.className = 'related-experience-card';
    
    card.innerHTML = `
        <div class="related-image">
            <div class="placeholder-image">🎯</div>
        </div>
        <div class="related-content">
            <h4>${experience.title}</h4>
            <p class="related-location">${experience.location}</p>
            <div class="related-rating">
                <span class="stars">${'⭐'.repeat(Math.floor(experience.rating || 4.5))}</span>
                <span class="rating-text">${experience.rating || 4.5} (${experience.review_count || 0})</span>
            </div>
            <div class="related-price">
                <span class="price-from">${experience.price.toLocaleString('tr-TR')} ₺</span>
                <span class="per-person">kişi başı</span>
            </div>
            <button class="btn-outline btn-small" onclick="viewExperience(${experience.id})">
                Detayları Gör
            </button>
        </div>
    `;
    
    return card;
}

// View experience details
function viewExperience(experienceId) {
    window.location.href = `experience-detail.html?id=${experienceId}`;
}

// Download ticket function
function downloadTicket() {
    if (!window.currentBooking) {
        showNotification('Bilet bilgileri bulunamadı', 'error');
        return;
    }
    
    try {
        // Create ticket content
        const ticketContent = generateTicketContent(window.currentBooking);
        
        // Create and download PDF (simulated)
        const blob = new Blob([ticketContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `LocalExp-Bilet-${window.currentBooking.bookingId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showNotification('Biletiniz indirildi!', 'success');
        
    } catch (error) {
        console.error('Download error:', error);
        showNotification('Bilet indirme sırasında hata oluştu', 'error');
    }
}

// Generate ticket content
function generateTicketContent(booking) {
    return `
═══════════════════════════════════════
           LOCALEXP BİLETİ
═══════════════════════════════════════

Rezervasyon No: ${booking.bookingId}
Tarih: ${new Date().toLocaleDateString('tr-TR')}

───────────────────────────────────────
DENEYİM BİLGİLERİ
───────────────────────────────────────
Deneyim: ${booking.experienceName}
Tarih: ${formatDate(booking.date)}
Katılımcı Sayısı: ${booking.guests} kişi
Toplam Tutar: ${booking.totalPrice.toLocaleString('tr-TR')} ₺

───────────────────────────────────────
MÜŞTERİ BİLGİLERİ
───────────────────────────────────────
Ad Soyad: ${booking.customerData?.firstName} ${booking.customerData?.lastName}
E-posta: ${booking.customerData?.email}
Telefon: ${booking.customerData?.phone}

───────────────────────────────────────
ÖNEMLI BİLGİLER
───────────────────────────────────────
• Bu bilet deneyime katılım için gereklidir
• Deneyim başlamadan 15 dakika önce buluşma noktasında olun
• İptal için 24 saat öncesinden haber verin
• Sorularınız için: +90 555 123 45 67

═══════════════════════════════════════
        LocalExp - Yerel Deneyimler
           www.localexp.com
═══════════════════════════════════════
    `;
}

// Share booking function
function shareBooking() {
    if (!window.currentBooking) {
        showNotification('Paylaşılacak rezervasyon bulunamadı', 'error');
        return;
    }
    
    const booking = window.currentBooking;
    const shareText = `LocalExp'te harika bir deneyim rezerve ettim! 🎉\n\n${booking.experienceName}\n📅 ${formatDate(booking.date)}\n👥 ${booking.guests} kişi\n\nSiz de LocalExp'te yerel deneyimleri keşfedin: ${window.location.origin}`;
    
    if (navigator.share) {
        // Native sharing API
        navigator.share({
            title: 'LocalExp Rezervasyonum',
            text: shareText,
            url: window.location.origin
        }).then(() => {
            showNotification('Rezervasyon paylaşıldı!', 'success');
        }).catch(error => {
            console.error('Share error:', error);
            fallbackShare(shareText);
        });
    } else {
        fallbackShare(shareText);
    }
}

// Fallback share function
function fallbackShare(text) {
    // Copy to clipboard
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Rezervasyon bilgileri panoya kopyalandı!', 'success');
        }).catch(() => {
            showShareModal(text);
        });
    } else {
        showShareModal(text);
    }
}

// Show share modal
function showShareModal(text) {
    const modal = document.createElement('div');
    modal.className = 'share-modal';
    modal.innerHTML = `
        <div class="share-modal-content">
            <div class="share-modal-header">
                <h3>Rezervasyonu Paylaş</h3>
                <button class="close-btn" onclick="this.closest('.share-modal').remove()">×</button>
            </div>
            <div class="share-modal-body">
                <textarea readonly>${text}</textarea>
                <div class="share-buttons">
                    <button onclick="copyShareText(this)" class="btn-primary">Kopyala</button>
                    <a href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" class="btn-secondary">WhatsApp</a>
                    <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}" target="_blank" class="btn-outline">Twitter</a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Copy share text
function copyShareText(button) {
    const textarea = button.closest('.share-modal-body').querySelector('textarea');
    textarea.select();
    document.execCommand('copy');
    
    const originalText = button.textContent;
    button.textContent = 'Kopyalandı!';
    setTimeout(() => {
        button.textContent = originalText;
    }, 2000);
    
    showNotification('Metin kopyalandı!', 'success');
}

// Open WhatsApp support
function openWhatsApp() {
    const message = encodeURIComponent('Merhaba, LocalExp rezervasyonum hakkında bilgi almak istiyorum.');
    const whatsappUrl = `https://wa.me/905551234567?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Clean up booking data (remove sensitive information)
function cleanupBookingData() {
    // 5 dakika sonra hassas verileri temizle
    setTimeout(() => {
        const booking = localStorage.getItem('currentBooking');
        if (booking) {
            const bookingData = JSON.parse(booking);
            
            // Hassas verileri kaldır
            if (bookingData.paymentData) {
                delete bookingData.paymentData;
            }
            if (bookingData.customerData?.creditCard) {
                delete bookingData.customerData.creditCard;
            }
            
            localStorage.setItem('currentBooking', JSON.stringify(bookingData));
        }
    }, 5 * 60 * 1000); // 5 dakika
}

// Utility functions
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function formatDate(dateString) {
    if (!dateString) return '';
    
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        return dateString;
    }
}

function generateBookingId() {
    return 'LXP' + Date.now().toString().slice(-6);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}
// Load related experiences
async function loadRelatedExperiences() {
    try {
        const experiences = await api.getExperiences();
        const relatedContainer = document.getElementById('related-experiences');
        
        if (!relatedContainer || !experiences.length) return;
        
        // İlk 3 deneyimi göster
        const relatedExperiences = experiences.slice(0, 3);
        
        relatedContainer.innerHTML = relatedExperiences.map(exp => `
            <div class="related-experience-card">
                <div class="related-experience-image">
                    <img src="${exp.image_url || '/images/default-experience.jpg'}" alt="${exp.title}">
                </div>
                <div class="related-experience-info">
                    <h4>${exp.title}</h4>
                    <p class="related-experience-location">${exp.location}</p>
                    <p class="related-experience-price">${exp.price.toLocaleString('tr-TR')} ₺</p>
                    <a href="experience-detail.html?id=${exp.id}" class="btn btn-outline">Detayları Gör</a>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Related experiences loading error:', error);
    }
}

// Clean up sensitive booking data
function cleanupBookingData() {
    // 5 dakika sonra hassas verileri temizle
    setTimeout(() => {
        localStorage.removeItem('currentBooking');
        localStorage.removeItem('paymentData');
        console.log('Booking data cleaned up for security');
    }, 5 * 60 * 1000); // 5 minutes
}

// Utility functions
function updateElement(id, content) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = content;
    }
}

function formatDate(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
}

function generateBookingId() {
    return 'LXP' + Date.now().toString().slice(-6);
}

// Download ticket functionality
function downloadTicket() {
    if (!window.currentBooking) {
        showNotification('Bilet bilgileri bulunamadı', 'error');
        return;
    }
    
    const booking = window.currentBooking;
    
    // Create ticket content
    const ticketContent = `
LocalExp - Rezervasyon Bileti
=============================

Rezervasyon ID: ${booking.bookingId || generateBookingId()}
Deneyim: ${booking.experienceName || 'Deneyim'}
Tarih: ${formatDate(booking.date)}
Katılımcı Sayısı: ${booking.guests || 1} kişi
Toplam Tutar: ${(booking.totalPrice || 0).toLocaleString('tr-TR')} ₺

Müşteri Bilgileri:
${booking.customerData ? `${booking.customerData.firstName} ${booking.customerData.lastName}` : 'Müşteri'}
${booking.customerData ? booking.customerData.email : ''}
${booking.customerData ? booking.customerData.phone : ''}

İletişim: +90 212 123 45 67
Web: www.localexp.com

Bu bilet rezervasyonunuzun onayıdır.
Lütfen deneyim günü yanınızda bulundurun.
    `;
    
    // Create and download file
    const blob = new Blob([ticketContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LocalExp-Bilet-${booking.bookingId || generateBookingId()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Bilet indirildi!', 'success');
}

// Share booking functionality
function shareBooking() {
    if (!window.currentBooking) {
        showNotification('Paylaşılacak rezervasyon bulunamadı', 'error');
        return;
    }
    
    const booking = window.currentBooking;
    const shareText = `LocalExp ile harika bir deneyim rezervasyonu yaptım! 🎉\n\n${booking.experienceName}\n📅 ${formatDate(booking.date)}\n👥 ${booking.guests} kişi\n\nSiz de LocalExp'i deneyin: www.localexp.com`;
    
    if (navigator.share) {
        // Native sharing API
        navigator.share({
            title: 'LocalExp Rezervasyonum',
            text: shareText,
            url: window.location.origin
        }).catch(err => console.log('Share error:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Rezervasyon bilgileri panoya kopyalandı!', 'success');
        }).catch(() => {
            showNotification('Paylaşım başarısız', 'error');
        });
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Download ticket button
    const downloadBtn = document.getElementById('download-ticket-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadTicket);
    }
    
    // Share booking button
    const shareBtn = document.getElementById('share-booking-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', shareBooking);
    }
    
    // Print ticket button
    const printBtn = document.getElementById('print-ticket-btn');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
    
    // New booking button
    const newBookingBtn = document.getElementById('new-booking-btn');
    if (newBookingBtn) {
        newBookingBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    
    // My bookings button
    const myBookingsBtn = document.getElementById('my-bookings-btn');
    if (myBookingsBtn) {
        myBookingsBtn.addEventListener('click', function() {
            // Profil sayfasına yönlendir (şimdilik ana sayfa)
            window.location.href = 'index.html';
        });
    }
});

// Global functions
window.downloadTicket = downloadTicket;
window.shareBooking = shareBooking;

console.log('✅ Booking Success page loaded successfully');