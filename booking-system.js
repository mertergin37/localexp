// Booking System - Complete Flow
document.addEventListener('DOMContentLoaded', function() {
    // Load booking data from localStorage
    loadBookingData();
    
    // Initialize form handlers
    initializeFormHandlers();
    
    // Initialize participants section
    initializeParticipants();
});

// Load booking data from previous step
function loadBookingData() {
    const bookingData = localStorage.getItem('currentBooking');
    
    if (bookingData) {
        const booking = JSON.parse(bookingData);
        
        // Tedarikçi ürünlerinden detayları al
        const agentProducts = JSON.parse(localStorage.getItem('agentProducts') || '[]');
        const product = agentProducts.find(p => p.title === booking.experienceName);
        
        if (product) {
            // Ürün detaylarını booking'e ekle
            booking.experienceId = product.id;
            booking.agentId = product.agentId;
            booking.contactPhone = product.contactPhone;
            booking.emergencyPhone = product.emergencyPhone;
            booking.cancellationPolicy = product.cancellationPolicy;
            booking.weatherPolicy = product.weatherPolicy;
            
            // Güncellenmiş booking'i kaydet
            localStorage.setItem('currentBooking', JSON.stringify(booking));
        }
        
        // Update summary information
        updateElement('summary-experience-name', booking.experienceName);
        updateElement('summary-date', formatDate(booking.date));
        updateElement('summary-guests', `${booking.guests} kişi`);
        updateElement('summary-booking-id', booking.bookingId);
        
        // Update price information
        updateElement('unit-price', booking.price.toLocaleString('tr-TR'));
        updateElement('guest-count', booking.guests);
        updateElement('subtotal', booking.totalPrice.toLocaleString('tr-TR'));
        updateElement('total-price', booking.totalPrice.toLocaleString('tr-TR'));
        
        // Store guest count for participants
        window.currentBooking = booking;
    } else {
        // Redirect to experiences if no booking data
        window.location.href = 'experiences.html';
    }
}

// Initialize form handlers
function initializeFormHandlers() {
    const customerForm = document.getElementById('customer-form');
    
    // Giriş yapılmış kullanıcı bilgilerini doldur
    fillUserInfo();
    
    if (customerForm) {
        customerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Collect form data
                const formData = new FormData(customerForm);
                const customerData = {
                    firstName: formData.get('firstName'),
                    lastName: formData.get('lastName'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    specialRequests: formData.get('specialRequests'),
                    newsletter: formData.get('newsletter') === 'on',
                    participants: collectParticipantData()
                };
                
                // Update booking data
                const currentBooking = JSON.parse(localStorage.getItem('currentBooking'));
                currentBooking.customerData = customerData;
                currentBooking.step = 2;
                
                localStorage.setItem('currentBooking', JSON.stringify(currentBooking));
                
                // Redirect to confirmation page
                window.location.href = 'booking-confirmation.html';
            }
        });
    }
}

// Initialize participants section
function initializeParticipants() {
    const booking = window.currentBooking;
    if (!booking) return;
    
    const participantsSection = document.getElementById('participants-section');
    const participantsList = document.getElementById('participants-list');
    
    if (parseInt(booking.guests) <= 1) {
        participantsSection.style.display = 'none';
        return;
    }
    
    // Create participant forms (excluding the main customer)
    for (let i = 2; i <= parseInt(booking.guests); i++) {
        createParticipantForm(i, participantsList);
    }
}

// Create participant form
function createParticipantForm(participantNumber, container) {
    const participantDiv = document.createElement('div');
    participantDiv.className = 'participant-item';
    participantDiv.innerHTML = `
        <div class="participant-header">
            <h3 class="participant-title">${participantNumber}. Katılımcı</h3>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label for="participant-${participantNumber}-firstName">Ad *</label>
                <input type="text" id="participant-${participantNumber}-firstName" name="participant-${participantNumber}-firstName" required>
            </div>
            <div class="form-group">
                <label for="participant-${participantNumber}-lastName">Soyad *</label>
                <input type="text" id="participant-${participantNumber}-lastName" name="participant-${participantNumber}-lastName" required>
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label for="participant-${participantNumber}-age">Yaş</label>
                <input type="number" id="participant-${participantNumber}-age" name="participant-${participantNumber}-age" min="1" max="120">
            </div>
            <div class="form-group">
                <label for="participant-${participantNumber}-phone">Telefon</label>
                <input type="tel" id="participant-${participantNumber}-phone" name="participant-${participantNumber}-phone">
            </div>
        </div>
    `;
    
    container.appendChild(participantDiv);
}

// Collect participant data
function collectParticipantData() {
    const participants = [];
    const booking = window.currentBooking;
    
    if (!booking || parseInt(booking.guests) <= 1) {
        return participants;
    }
    
    for (let i = 2; i <= parseInt(booking.guests); i++) {
        const firstName = document.getElementById(`participant-${i}-firstName`)?.value;
        const lastName = document.getElementById(`participant-${i}-lastName`)?.value;
        const age = document.getElementById(`participant-${i}-age`)?.value;
        const phone = document.getElementById(`participant-${i}-phone`)?.value;
        
        if (firstName && lastName) {
            participants.push({
                firstName,
                lastName,
                age: age || null,
                phone: phone || null
            });
        }
    }
    
    return participants;
}

// Form validation
function validateForm() {
    const requiredFields = [
        'firstName',
        'lastName', 
        'email',
        'phone'
    ];
    
    let isValid = true;
    
    // Check required fields
    requiredFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field && !field.value.trim()) {
            showFieldError(field, 'Bu alan zorunludur');
            isValid = false;
        } else if (field) {
            clearFieldError(field);
        }
    });
    
    // Check email format
    const emailField = document.getElementById('email');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            showFieldError(emailField, 'Geçerli bir e-posta adresi girin');
            isValid = false;
        }
    }
    
    // Check phone format
    const phoneField = document.getElementById('phone');
    if (phoneField && phoneField.value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(phoneField.value)) {
            showFieldError(phoneField, 'Geçerli bir telefon numarası girin');
            isValid = false;
        }
    }
    
    // Check terms agreement
    const termsField = document.getElementById('terms');
    if (termsField && !termsField.checked) {
        alert('Kullanım şartlarını kabul etmelisiniz');
        isValid = false;
    }
    
    // Validate participant fields
    const booking = window.currentBooking;
    if (booking && parseInt(booking.guests) > 1) {
        for (let i = 2; i <= parseInt(booking.guests); i++) {
            const firstNameField = document.getElementById(`participant-${i}-firstName`);
            const lastNameField = document.getElementById(`participant-${i}-lastName`);
            
            if (firstNameField && !firstNameField.value.trim()) {
                showFieldError(firstNameField, 'Bu alan zorunludur');
                isValid = false;
            }
            
            if (lastNameField && !lastNameField.value.trim()) {
                showFieldError(lastNameField, 'Bu alan zorunludur');
                isValid = false;
            }
        }
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = '#dc3545';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '4px';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(field) {
    field.style.borderColor = '#e6e6e6';
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Utility functions
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Auto-save form data
function autoSaveFormData() {
    const customerForm = document.getElementById('customer-form');
    if (!customerForm) return;
    
    const formData = new FormData(customerForm);
    const formObject = {};
    
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    localStorage.setItem('formDraft', JSON.stringify(formObject));
}

// Load saved form data
function loadSavedFormData() {
    const savedData = localStorage.getItem('formDraft');
    if (!savedData) return;
    
    try {
        const formData = JSON.parse(savedData);
        
        Object.keys(formData).forEach(key => {
            const field = document.getElementById(key);
            if (field) {
                if (field.type === 'checkbox') {
                    field.checked = formData[key] === 'on';
                } else {
                    field.value = formData[key];
                }
            }
        });
    } catch (error) {
        console.error('Error loading saved form data:', error);
    }
}

// Initialize auto-save
document.addEventListener('DOMContentLoaded', function() {
    loadSavedFormData();
    
    // Auto-save every 30 seconds
    setInterval(autoSaveFormData, 30000);
    
    // Save on form change
    const customerForm = document.getElementById('customer-form');
    if (customerForm) {
        customerForm.addEventListener('input', debounce(autoSaveFormData, 1000));
    }
});

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Giriş yapılmış kullanıcı bilgilerini doldur
function fillUserInfo() {
    const userData = localStorage.getItem('userData');
    
    if (userData) {
        const user = JSON.parse(userData);
        
        // Form alanlarını doldur
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        
        if (firstNameInput) firstNameInput.value = user.firstName || '';
        if (lastNameInput) lastNameInput.value = user.lastName || '';
        if (emailInput) emailInput.value = user.email || '';
        if (phoneInput) phoneInput.value = user.phone || '';
    }
}