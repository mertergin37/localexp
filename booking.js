// Booking System
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('booking-form');
    const bookingDate = document.getElementById('booking-date');
    const guestCount = document.getElementById('guest-count');
    
    // Set minimum date to today
    if (bookingDate) {
        const today = new Date().toISOString().split('T')[0];
        bookingDate.min = today;
    }
    
    // Handle form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(bookingForm);
            const date = formData.get('date');
            const guests = formData.get('guests');
            
            if (!date || !guests) {
                alert('Lütfen tüm alanları doldurun.');
                return;
            }
            
            // Store booking data in localStorage
            const bookingData = {
                experienceName: 'Kapadokya Sıcak Hava Balonu Turu',
                date: date,
                guests: guests,
                price: 2450,
                totalPrice: parseInt(guests) * 2450,
                bookingId: generateBookingId(),
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('currentBooking', JSON.stringify(bookingData));
            
            // Redirect to booking form page
            window.location.href = 'booking-form.html';
        });
    }
    
    // Generate unique booking ID
    function generateBookingId() {
        return 'LEX' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase();
    }
    
    // Update total price when guest count changes
    if (guestCount) {
        guestCount.addEventListener('change', function() {
            const guests = parseInt(this.value) || 0;
            const pricePerPerson = 2450;
            const totalPrice = guests * pricePerPerson;
            
            // Update button text if exists
            const bookButton = document.querySelector('.book-now-btn');
            if (bookButton && guests > 0) {
                bookButton.textContent = `Rezervasyon Yap - ₺${totalPrice.toLocaleString('tr-TR')}`;
            } else if (bookButton) {
                bookButton.textContent = 'Rezervasyon Yap';
            }
        });
    }
});

// Experience data for dynamic loading (if needed)
const experienceData = {
    1: {
        name: 'Kapadokya Sıcak Hava Balonu Turu',
        price: 2450,
        duration: '3 saat',
        maxGuests: 8,
        location: 'Kapadokya, Nevşehir',
        rating: 4.8,
        reviews: 245
    },
    2: {
        name: 'İstanbul Tarihi Yarımada Turu',
        price: 850,
        duration: '6 saat',
        maxGuests: 15,
        location: 'İstanbul',
        rating: 4.9,
        reviews: 189
    },
    3: {
        name: 'Gaziantep Mutfağı Deneyimi',
        price: 650,
        duration: '4 saat',
        maxGuests: 10,
        location: 'Gaziantep',
        rating: 4.7,
        reviews: 156
    },
    4: {
        name: 'Pamukkale Doğa Yürüyüşü',
        price: 750,
        duration: '5 saat',
        maxGuests: 12,
        location: 'Pamukkale, Denizli',
        rating: 4.6,
        reviews: 98
    },
    5: {
        name: 'Fethiye Yamaç Paraşütü',
        price: 1200,
        duration: '2 saat',
        maxGuests: 1,
        location: 'Fethiye, Muğla',
        rating: 4.8,
        reviews: 134
    },
    6: {
        name: 'Efes Antik Kenti Turu',
        price: 550,
        duration: '4 saat',
        maxGuests: 20,
        location: 'Selçuk, İzmir',
        rating: 4.7,
        reviews: 87
    }
};

// Load experience data dynamically if URL has ID parameter
function loadExperienceData() {
    const urlParams = new URLSearchParams(window.location.search);
    const experienceId = urlParams.get('id');
    
    if (experienceId && experienceData[experienceId]) {
        const experience = experienceData[experienceId];
        
        // Update page title
        document.title = `${experience.name} - LocalExp`;
        
        // Update experience details if elements exist
        const titleElement = document.querySelector('.detail-title');
        if (titleElement) {
            titleElement.textContent = experience.name;
        }
        
        const priceElement = document.querySelector('.amount');
        if (priceElement) {
            priceElement.textContent = experience.price.toLocaleString('tr-TR');
        }
        
        const locationElement = document.querySelector('.location');
        if (locationElement) {
            locationElement.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                </svg>
                ${experience.location}
            `;
        }
        
        const ratingScoreElement = document.querySelector('.rating-score');
        if (ratingScoreElement) {
            ratingScoreElement.textContent = experience.rating;
        }
        
        const ratingCountElement = document.querySelector('.rating-count');
        if (ratingCountElement) {
            ratingCountElement.textContent = `(${experience.reviews} yorum)`;
        }
    }
}

// Load experience data on page load
loadExperienceData();