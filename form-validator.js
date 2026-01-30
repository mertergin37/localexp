// LocalExp Global Form Validation System
class FormValidator {
    constructor() {
        this.rules = {
            required: (value) => value && value.trim() !== '',
            email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            phone: (value) => /^(\+90|0)?[5][0-9]{9}$/.test(value.replace(/\s/g, '')),
            minLength: (value, min) => value && value.length >= min,
            maxLength: (value, max) => value && value.length <= max,
            numeric: (value) => /^\d+$/.test(value),
            alphanumeric: (value) => /^[a-zA-Z0-9\s]+$/.test(value),
            creditCard: (value) => this.validateCreditCard(value),
            cvv: (value) => /^\d{3,4}$/.test(value),
            expiryDate: (value) => this.validateExpiryDate(value),
            date: (value) => this.validateDate(value),
            futureDate: (value) => this.validateFutureDate(value)
        };
        
        this.messages = {
            required: 'Bu alan zorunludur',
            email: 'Geçerli bir e-posta adresi girin',
            phone: 'Geçerli bir telefon numarası girin (örn: 0555 123 45 67)',
            minLength: 'En az {min} karakter olmalıdır',
            maxLength: 'En fazla {max} karakter olmalıdır',
            numeric: 'Sadece rakam girebilirsiniz',
            alphanumeric: 'Sadece harf ve rakam girebilirsiniz',
            creditCard: 'Geçerli bir kredi kartı numarası girin',
            cvv: 'Geçerli bir CVV kodu girin (3-4 haneli)',
            expiryDate: 'Geçerli bir son kullanma tarihi girin (AA/YY)',
            date: 'Geçerli bir tarih girin',
            futureDate: 'Gelecek bir tarih seçin'
        };
        
        this.init();
    }
    
    init() {
        // Auto-initialize on DOM ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupValidation());
        } else {
            this.setupValidation();
        }
    }
    
    setupValidation() {
        // Find all forms with validation
        const forms = document.querySelectorAll('form[data-validate]');
        forms.forEach(form => this.initializeForm(form));
        
        // Setup real-time validation for inputs
        const inputs = document.querySelectorAll('input[data-validate], select[data-validate], textarea[data-validate]');
        inputs.forEach(input => this.initializeInput(input));
    }
    
    initializeForm(form) {
        form.addEventListener('submit', (e) => {
            if (!this.validateForm(form)) {
                e.preventDefault();
                e.stopPropagation();
            }
        });
    }
    
    initializeInput(input) {
        // Real-time validation on blur
        input.addEventListener('blur', () => {
            this.validateInput(input);
        });
        
        // Clear error on input
        input.addEventListener('input', () => {
            this.clearError(input);
        });
        
        // Special formatting for certain input types
        if (input.dataset.format) {
            this.setupFormatting(input);
        }
    }
    
    validateForm(form) {
        const inputs = form.querySelectorAll('input[data-validate], select[data-validate], textarea[data-validate]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateInput(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateInput(input) {
        const rules = input.dataset.validate.split('|');
        const value = input.value;
        
        for (const rule of rules) {
            const [ruleName, ...params] = rule.split(':');
            
            if (!this.rules[ruleName]) {
                console.warn(`Unknown validation rule: ${ruleName}`);
                continue;
            }
            
            const isValid = this.rules[ruleName](value, ...params);
            
            if (!isValid) {
                this.showError(input, ruleName, params);
                return false;
            }
        }
        
        this.clearError(input);
        return true;
    }
    
    showError(input, ruleName, params = []) {
        this.clearError(input);
        
        let message = this.messages[ruleName] || 'Geçersiz değer';
        
        // Replace placeholders in message
        params.forEach((param, index) => {
            const placeholder = `{${Object.keys(this.messages)[index] || index}}`;
            message = message.replace(placeholder, param);
        });
        
        // Add error class to input
        input.classList.add('error');
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // Insert error message after input
        input.parentNode.insertBefore(errorElement, input.nextSibling);
        
        // Focus on first error
        if (!document.querySelector('.error-message')) {
            input.focus();
        }
    }
    
    clearError(input) {
        input.classList.remove('error');
        
        const errorMessage = input.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    setupFormatting(input) {
        const format = input.dataset.format;
        
        switch (format) {
            case 'phone':
                this.setupPhoneFormatting(input);
                break;
            case 'creditCard':
                this.setupCreditCardFormatting(input);
                break;
            case 'expiryDate':
                this.setupExpiryDateFormatting(input);
                break;
            case 'cvv':
                this.setupCVVFormatting(input);
                break;
        }
    }
    
    setupPhoneFormatting(input) {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.startsWith('90')) {
                value = value.substring(2);
            }
            
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = value;
                } else if (value.length <= 6) {
                    value = `${value.slice(0, 3)} ${value.slice(3)}`;
                } else if (value.length <= 8) {
                    value = `${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6)}`;
                } else {
                    value = `${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6, 8)} ${value.slice(8, 10)}`;
                }
                
                if (value.length === 13) {
                    value = `0${value}`;
                }
            }
            
            e.target.value = value;
        });
    }
    
    setupCreditCardFormatting(input) {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
            
            if (value.length > 19) {
                value = value.substring(0, 19);
            }
            
            e.target.value = value;
        });
    }
    
    setupExpiryDateFormatting(input) {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 2) {
                value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
            }
            
            e.target.value = value;
        });
    }
    
    setupCVVFormatting(input) {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 4) {
                value = value.substring(0, 4);
            }
            
            e.target.value = value;
        });
    }
    
    // Validation helper methods
    validateCreditCard(cardNumber) {
        const number = cardNumber.replace(/\s/g, '');
        
        if (!/^\d{13,19}$/.test(number)) {
            return false;
        }
        
        // Luhn algorithm
        let sum = 0;
        let isEven = false;
        
        for (let i = number.length - 1; i >= 0; i--) {
            let digit = parseInt(number.charAt(i));
            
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
    
    validateExpiryDate(expiryDate) {
        const match = expiryDate.match(/^(\d{2})\/(\d{2})$/);
        
        if (!match) {
            return false;
        }
        
        const month = parseInt(match[1]);
        const year = parseInt(`20${match[2]}`);
        
        if (month < 1 || month > 12) {
            return false;
        }
        
        const now = new Date();
        const expiry = new Date(year, month - 1);
        
        return expiry > now;
    }
    
    validateDate(dateString) {
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    }
    
    validateFutureDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        
        return date >= now;
    }
    
    // Public methods
    validate(formOrInput) {
        if (formOrInput.tagName === 'FORM') {
            return this.validateForm(formOrInput);
        } else {
            return this.validateInput(formOrInput);
        }
    }
    
    clearAllErrors(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => this.clearError(input));
    }
    
    addCustomRule(name, validator, message) {
        this.rules[name] = validator;
        this.messages[name] = message;
    }
}

// Global instance
const formValidator = new FormValidator();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FormValidator;
}

// Global utility functions
window.validateForm = function(form) {
    return formValidator.validate(form);
};

window.validateInput = function(input) {
    return formValidator.validate(input);
};

window.clearFormErrors = function(form) {
    formValidator.clearAllErrors(form);
};