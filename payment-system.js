// Payment System
document.addEventListener('DOMContentLoaded', function() {
    // Load booking and customer data
    loadPaymentData();
    
    // Initialize payment form handlers
    initializePaymentHandlers();
    
    // Initialize card input formatting
    initializeCardFormatting();
    
    // Initialize payment method switching
    initializePaymentMethods();
});

// Load payment data from previous steps
function loadPaymentData() {
    const bookingData = localStorage.getItem('currentBooking');
    
    if (!bookingData) {
        window.location.href = 'experiences.html';
        return;
    }
    
    const booking = JSON.parse(bookingData);
    
    // Check if customer data exists
    if (!booking.customerData) {
        window.location.href = 'booking-form.html';
        return;
    }
    
    // Update customer information
    const customerData = booking.customerData;
    updateElement('customer-name', `${customerData.firstName} ${customerData.lastName}`);
    updateElement('customer-email', customerData.email);
    updateElement('customer-phone', customerData.phone);
    
    // Update booking summary
    updateElement('summary-experience-name', booking.experienceName);
    updateElement('summary-date', formatDate(booking.date));
    updateElement('summary-guests', `${booking.guests} kişi`);
    updateElement('summary-booking-id', booking.bookingId);
    
    // Update price information
    updateElement('unit-price', booking.price.toLocaleString('tr-TR'));
    updateElement('guest-count', booking.guests);
    updateElement('subtotal', booking.totalPrice.toLocaleString('tr-TR'));
    updateElement('total-price', booking.totalPrice.toLocaleString('tr-TR'));
    updateElement('total-amount', booking.totalPrice.toLocaleString('tr-TR'));
    updateElement('final-amount', booking.totalPrice.toLocaleString('tr-TR'));
    
    // Calculate installment amounts
    calculateInstallments(booking.totalPrice);
    
    // Store booking for later use
    window.currentBooking = booking;
}

// Initialize payment form handlers
function initializePaymentHandlers() {
    const paymentForm = document.getElementById('payment-form');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validatePaymentForm()) {
                processPayment();
            }
        });
    }
}

// Initialize card input formatting
function initializeCardFormatting() {
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryDateInput = document.getElementById('expiryDate');
    const cvvInput = document.getElementById('cvv');
    
    // Card number formatting
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            
            if (formattedValue.length <= 19) {
                e.target.value = formattedValue;
            }
            
            // Detect card type
            detectCardType(value);
        });
        
        cardNumberInput.addEventListener('keydown', function(e) {
            // Allow backspace, delete, tab, escape, enter
            if ([46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
                // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
                (e.keyCode === 65 && e.ctrlKey === true) ||
                (e.keyCode === 67 && e.ctrlKey === true) ||
                (e.keyCode === 86 && e.ctrlKey === true) ||
                (e.keyCode === 88 && e.ctrlKey === true)) {
                return;
            }
            // Ensure that it is a number and stop the keypress
            if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        });
    }
    
    // Expiry date formatting
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // CVV formatting
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    }
}

// Initialize payment method switching
function initializePaymentMethods() {
    const paymentOptions = document.querySelectorAll('input[name="paymentMethod"]');
    const installmentSection = document.getElementById('installment-section');
    
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Update active state
            document.querySelectorAll('.payment-option').forEach(opt => {
                opt.classList.remove('active');
            });
            
            this.closest('.payment-option').classList.add('active');
            
            // Show/hide installment section
            if (this.value === 'installment') {
                installmentSection.style.display = 'block';
            } else {
                installmentSection.style.display = 'none';
            }
        });
    });
    
    // Handle installment selection
    const installmentOptions = document.querySelectorAll('input[name="installments"]');
    installmentOptions.forEach(option => {
        option.addEventListener('change', function() {
            updateFinalAmount(this.value);
        });
    });
}

// Detect card type
function detectCardType(cardNumber) {
    const cardIcons = document.querySelectorAll('.card-icon');
    
    // Reset all icons
    cardIcons.forEach(icon => {
        icon.style.opacity = '0.3';
    });
    
    // Detect card type based on first digits
    if (cardNumber.startsWith('4')) {
        // Visa
        const visaIcon = document.querySelector('.card-icon[alt="Visa"]');
        if (visaIcon) visaIcon.style.opacity = '1';
    } else if (cardNumber.startsWith('5') || cardNumber.startsWith('2')) {
        // Mastercard
        const mastercardIcon = document.querySelector('.card-icon[alt="Mastercard"]');
        if (mastercardIcon) mastercardIcon.style.opacity = '1';
    }
}

// Calculate installment amounts
function calculateInstallments(totalAmount) {
    const installments = [3, 6, 12];
    
    installments.forEach(months => {
        const monthlyAmount = Math.ceil(totalAmount / months);
        const element = document.getElementById(`installment-${months}`);
        if (element) {
            element.textContent = `₺${monthlyAmount.toLocaleString('tr-TR')} x ${months}`;
        }
    });
}

// Update final amount based on installment selection
function updateFinalAmount(installments) {
    const booking = window.currentBooking;
    if (!booking) return;
    
    let finalAmount = booking.totalPrice;
    
    // Add installment fees (example: 2% per installment period)
    if (installments > 1) {
        const feeRate = 0.02 * (installments / 3); // 2% per 3 months
        finalAmount = Math.ceil(finalAmount * (1 + feeRate));
    }
    
    updateElement('final-amount', finalAmount.toLocaleString('tr-TR'));
}

// Validate payment form
function validatePaymentForm() {
    let isValid = true;
    
    // Clear previous errors
    clearAllErrors();
    
    // Validate card number
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    if (!cardNumber || cardNumber.length < 13 || cardNumber.length > 19) {
        showFieldError('cardNumber', 'Geçerli bir kart numarası girin');
        isValid = false;
    } else if (!isValidCardNumber(cardNumber)) {
        showFieldError('cardNumber', 'Kart numarası geçersiz');
        isValid = false;
    }
    
    // Validate expiry date
    const expiryDate = document.getElementById('expiryDate').value;
    if (!expiryDate || !isValidExpiryDate(expiryDate)) {
        showFieldError('expiryDate', 'Geçerli bir son kullanma tarihi girin (MM/YY)');
        isValid = false;
    }
    
    // Validate CVV
    const cvv = document.getElementById('cvv').value;
    if (!cvv || cvv.length < 3 || cvv.length > 4) {
        showFieldError('cvv', 'Geçerli bir CVV kodu girin');
        isValid = false;
    }
    
    // Validate card name
    const cardName = document.getElementById('cardName').value.trim();
    if (!cardName || cardName.length < 2) {
        showFieldError('cardName', 'Kart üzerindeki ismi girin');
        isValid = false;
    }
    
    return isValid;
}

// Luhn algorithm for card validation
function isValidCardNumber(cardNumber) {
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i), 10);
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

// Validate expiry date
function isValidExpiryDate(expiryDate) {
    const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!regex.test(expiryDate)) {
        return false;
    }
    
    const [month, year] = expiryDate.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const cardYear = parseInt(year, 10);
    const cardMonth = parseInt(month, 10);
    
    if (cardYear < currentYear || (cardYear === currentYear && cardMonth < currentMonth)) {
        return false;
    }
    
    return true;
}

// Process payment
function processPayment() {
    const payButton = document.getElementById('pay-now-btn');
    const originalText = payButton.innerHTML;
    
    // Show loading state
    payButton.classList.add('loading');
    payButton.innerHTML = '<span class="btn-icon">⏳</span><span class="btn-text">İşleminiz gerçekleştiriliyor</span>';
    payButton.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Collect payment data
        const paymentData = {
            cardNumber: document.getElementById('cardNumber').value,
            expiryDate: document.getElementById('expiryDate').value,
            cvv: document.getElementById('cvv').value,
            cardName: document.getElementById('cardName').value,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            installments: document.querySelector('input[name="installments"]:checked')?.value || 1,
            timestamp: new Date().toISOString(),
            transactionId: generateTransactionId()
        };
        
        // Update booking with payment data
        const currentBooking = JSON.parse(localStorage.getItem('currentBooking'));
        currentBooking.paymentData = paymentData;
        currentBooking.paymentMethod = paymentData.paymentMethod;
        currentBooking.status = 'confirmed';
        currentBooking.step = 3;
        currentBooking.createdAt = new Date().toISOString();
        
        // Rezervasyonu kaydet
        saveBookingToDatabase(currentBooking);
        
        // Ürün kontejyanını güncelle
        updateProductQuota(currentBooking);
        
        localStorage.setItem('currentBooking', JSON.stringify(currentBooking));
        
        // Redirect to success page
        window.location.href = 'booking-success.html';
        
    }, 2000); // 2 second delay to simulate processing
}

// Rezervasyonu veritabanına kaydet
function saveBookingToDatabase(booking) {
    // Mevcut rezervasyonları al
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Yeni rezervasyon objesi oluştur
    const newBooking = {
        id: booking.bookingId,
        experienceId: booking.experienceId,
        experienceTitle: booking.experienceName,
        agentId: booking.agentId,
        customerInfo: booking.customerInfo,
        bookingDetails: {
            date: booking.date,
            guestCount: booking.guests,
            specialRequests: booking.specialRequests || ''
        },
        participants: booking.participants || [],
        pricing: {
            unitPrice: booking.price,
            total: booking.totalPrice,
            currency: 'TRY'
        },
        paymentMethod: booking.paymentMethod,
        paymentData: {
            transactionId: booking.paymentData.transactionId,
            timestamp: booking.paymentData.timestamp,
            installments: booking.paymentData.installments
        },
        status: 'confirmed',
        createdAt: booking.createdAt,
        updatedAt: booking.createdAt,
        contactInfo: {
            phone: booking.contactPhone,
            emergency: booking.emergencyPhone
        },
        policies: {
            cancellation: booking.cancellationPolicy,
            weather: booking.weatherPolicy
        }
    };
    
    // Rezervasyonu listeye ekle
    bookings.push(newBooking);
    
    // Kaydet
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Ürün kontejyanını güncelle
function updateProductQuota(booking) {
    let products = JSON.parse(localStorage.getItem('agentProducts') || '[]');
    const productIndex = products.findIndex(p => p.id == booking.experienceId);
    
    if (productIndex !== -1) {
        // Kontejyanı azalt
        products[productIndex].availableQuota -= booking.guests;
        products[productIndex].totalSold = (products[productIndex].totalSold || 0) + booking.guests;
        products[productIndex].bookings = (products[productIndex].bookings || 0) + 1;
        
        // Kaydet
        localStorage.setItem('agentProducts', JSON.stringify(products));
    }
}

// Generate transaction ID
function generateTransactionId() {
    return 'TXN' + Date.now().toString() + Math.random().toString(36).substr(2, 6).toUpperCase();
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    
    formGroup.classList.add('error');
    
    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorDiv = document.createElement('span');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// Clear all errors
function clearAllErrors() {
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error', 'success');
    });
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });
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

// Security: Clear sensitive data on page unload
window.addEventListener('beforeunload', function() {
    // Clear form data for security
    const sensitiveFields = ['cardNumber', 'cvv', 'cardName'];
    sensitiveFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.value = '';
        }
    });
});