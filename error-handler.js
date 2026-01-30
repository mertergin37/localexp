// LocalExp Global Error Handler
class ErrorHandler {
    constructor() {
        this.errors = [];
        this.maxErrors = 50;
        this.init();
    }
    
    init() {
        // Global error handlers
        window.addEventListener('error', (event) => {
            this.handleJavaScriptError(event.error, event.filename, event.lineno);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            this.handlePromiseRejection(event.reason);
        });
        
        // Network error handler
        this.setupNetworkErrorHandler();
        
        // API error handler
        this.setupAPIErrorHandler();
    }
    
    handleJavaScriptError(error, filename, lineno) {
        // Error null kontrolü
        if (!error) {
            error = { message: 'Bilinmeyen JavaScript hatası' };
        }
        
        const errorInfo = {
            type: 'javascript',
            message: error.message || 'JavaScript hatası',
            filename: filename || 'unknown',
            lineno: lineno || 0,
            stack: error.stack || '',
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        };
        
        this.logError(errorInfo);
        
        // Show user-friendly message for critical errors
        if (this.isCriticalError(error)) {
            this.showUserError('Beklenmeyen bir hata oluştu. Sayfayı yenilemeyi deneyin.', 'error');
        }
    }
    
    handlePromiseRejection(reason) {
        const errorInfo = {
            type: 'promise',
            message: reason.message || reason.toString(),
            stack: reason.stack || '',
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        this.logError(errorInfo);
        
        // Handle specific promise rejections
        if (reason.name === 'NetworkError') {
            this.showUserError('İnternet bağlantınızı kontrol edin', 'warning');
        } else if (reason.name === 'TypeError' && reason.message.includes('fetch')) {
            this.showUserError('Sunucuya bağlanılamıyor. Lütfen daha sonra tekrar deneyin.', 'error');
        }
    }
    
    setupNetworkErrorHandler() {
        // Override fetch to handle network errors
        const originalFetch = window.fetch;
        
        window.fetch = async function(...args) {
            try {
                const response = await originalFetch.apply(this, args);
                
                if (!response.ok) {
                    const errorInfo = {
                        type: 'network',
                        status: response.status,
                        statusText: response.statusText,
                        url: args[0],
                        timestamp: new Date().toISOString()
                    };
                    
                    window.errorHandler.logError(errorInfo);
                    
                    // Handle specific HTTP errors
                    if (response.status >= 500) {
                        window.errorHandler.showUserError('Sunucu hatası. Lütfen daha sonra tekrar deneyin.', 'error');
                    } else if (response.status === 404) {
                        window.errorHandler.showUserError('İstenen kaynak bulunamadı', 'warning');
                    } else if (response.status === 401) {
                        window.errorHandler.showUserError('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.', 'warning');
                        // Redirect to login
                        setTimeout(() => {
                            if (window.logout) {
                                window.logout();
                            }
                        }, 2000);
                    }
                }
                
                return response;
            } catch (error) {
                const errorInfo = {
                    type: 'network',
                    message: error.message,
                    url: args[0],
                    timestamp: new Date().toISOString()
                };
                
                window.errorHandler.logError(errorInfo);
                window.errorHandler.showUserError('Bağlantı hatası. İnternet bağlantınızı kontrol edin.', 'error');
                
                throw error;
            }
        };
    }
    
    setupAPIErrorHandler() {
        // API error handler for LocalExp API
        window.handleAPIError = (error, context = '') => {
            const errorInfo = {
                type: 'api',
                message: error.message || 'API hatası',
                context: context,
                timestamp: new Date().toISOString(),
                url: window.location.href
            };
            
            this.logError(errorInfo);
            
            // Show appropriate user message based on error type
            if (error.message.includes('Network')) {
                this.showUserError('İnternet bağlantınızı kontrol edin', 'warning');
            } else if (error.message.includes('timeout')) {
                this.showUserError('İşlem zaman aşımına uğradı. Tekrar deneyin.', 'warning');
            } else if (error.message.includes('401')) {
                this.showUserError('Oturum süreniz dolmuş. Tekrar giriş yapın.', 'warning');
            } else if (error.message.includes('403')) {
                this.showUserError('Bu işlem için yetkiniz bulunmuyor', 'error');
            } else if (error.message.includes('500')) {
                this.showUserError('Sunucu hatası. Lütfen daha sonra tekrar deneyin.', 'error');
            } else {
                this.showUserError('Bir hata oluştu. Lütfen tekrar deneyin.', 'error');
            }
        };
    }
    
    logError(errorInfo) {
        // Add to local error log
        this.errors.unshift(errorInfo);
        
        // Keep only last N errors
        if (this.errors.length > this.maxErrors) {
            this.errors = this.errors.slice(0, this.maxErrors);
        }
        
        // Log to console in development
        if (this.isDevelopment()) {
            console.error('LocalExp Error:', errorInfo);
        }
        
        // Send to error reporting service (if configured)
        this.reportError(errorInfo);
    }
    
    reportError(errorInfo) {
        // In production, you would send this to an error reporting service
        // like Sentry, LogRocket, or your own logging endpoint
        
        if (this.isProduction() && window.errorReportingEndpoint) {
            try {
                fetch(window.errorReportingEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(errorInfo)
                }).catch(() => {
                    // Silently fail error reporting
                });
            } catch (e) {
                // Silently fail error reporting
            }
        }
    }
    
    showUserError(message, type = 'error', duration = 5000) {
        // Remove existing error notifications
        const existingErrors = document.querySelectorAll('.error-notification');
        existingErrors.forEach(error => error.remove());
        
        // Create error notification
        const notification = document.createElement('div');
        notification.className = `notification error-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${this.getNotificationIcon(type)}
                </div>
                <div class="notification-message">${message}</div>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Auto hide
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, duration);
    }
    
    getNotificationIcon(type) {
        const icons = {
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️',
            success: '✅'
        };
        
        return icons[type] || icons.info;
    }
    
    isCriticalError(error) {
        const criticalErrors = [
            'ReferenceError',
            'TypeError',
            'SyntaxError'
        ];
        
        return criticalErrors.includes(error.name) || 
               error.message.includes('is not defined') ||
               error.message.includes('Cannot read property');
    }
    
    isDevelopment() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.hostname.includes('dev');
    }
    
    isProduction() {
        return !this.isDevelopment();
    }
    
    // Public methods
    getErrors() {
        return [...this.errors];
    }
    
    clearErrors() {
        this.errors = [];
    }
    
    reportCustomError(message, context = '', type = 'custom') {
        const errorInfo = {
            type: type,
            message: message,
            context: context,
            timestamp: new Date().toISOString(),
            url: window.location.href
        };
        
        this.logError(errorInfo);
    }
    
    showRetryDialog(message, retryCallback) {
        const dialog = document.createElement('div');
        dialog.className = 'retry-dialog';
        dialog.innerHTML = `
            <div class="retry-dialog-content">
                <div class="retry-dialog-header">
                    <h3>Hata Oluştu</h3>
                </div>
                <div class="retry-dialog-body">
                    <p>${message}</p>
                </div>
                <div class="retry-dialog-actions">
                    <button class="btn-secondary" onclick="this.closest('.retry-dialog').remove()">İptal</button>
                    <button class="btn-primary" onclick="(${retryCallback.toString()})(); this.closest('.retry-dialog').remove();">Tekrar Dene</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(dialog);
        
        // Close on outside click
        dialog.addEventListener('click', function(e) {
            if (e.target === dialog) {
                dialog.remove();
            }
        });
    }
}

// Initialize global error handler
const errorHandler = new ErrorHandler();
window.errorHandler = errorHandler;

// Global utility functions
window.reportError = function(message, context = '') {
    errorHandler.reportCustomError(message, context);
};

window.showError = function(message, type = 'error') {
    errorHandler.showUserError(message, type);
};

window.showRetryDialog = function(message, retryCallback) {
    errorHandler.showRetryDialog(message, retryCallback);
};