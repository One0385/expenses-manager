class ExpenseTracker {
    constructor() {
        this.form = document.getElementById('expenseForm');
        this.statusDiv = document.getElementById('status');
        this.submitBtn = this.form.querySelector('.submit-btn');
        this.isUpdating = false;
        this.updateRowId = null;
        
        this.init();
    }
    
    init() {
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
        
        // Add form submit handler
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Add input validation
        this.addInputValidation();
        
        // Check if Google Apps Script URL is configured
        this.checkConfiguration();
    }
    
    checkConfiguration() {
        const defaultUrl = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
        if (this.getGoogleScriptUrl() === defaultUrl) {
            this.showStatus('⚠️ Please configure your Google Apps Script URL in script.js', 'error');
            this.submitBtn.disabled = true;
        }
    }
    
    getGoogleScriptUrl() {
        // TODO: Replace this URL with your own Google Apps Script deployment URL
        return 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
    }
    
    addInputValidation() {
        const amountInput = document.getElementById('amount');
        
        // Format amount input to 2 decimal places
        amountInput.addEventListener('blur', () => {
            if (amountInput.value) {
                amountInput.value = parseFloat(amountInput.value).toFixed(2);
            }
        });
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = this.getFormData();
        
        if (!this.validateForm(formData)) {
            return;
        }
        
        this.setLoading(true);
        
        try {
            await this.sendToGoogleSheets(formData);
            const successMessage = this.isUpdating ? 'Expense updated successfully! 🎉' : 'Expense saved successfully! 🎉';
            this.showStatus(successMessage, 'success');
            
            this.resetForm();
            
        } catch (error) {
            console.error('Error:', error);
            const errorMessage = this.isUpdating ? 'Failed to update expense. Please try again.' : 'Failed to save expense. Please try again.';
            this.showStatus(errorMessage, 'error');
        } finally {
            this.setLoading(false);
        }
    }
    
    sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        return input
            .replace(/[<>\"'&]/g, match => ({
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#x27;',
                '&': '&amp;'
            }[match]))
            .trim();
    }
    
    getFormData() {
        const data = {
            amount: parseFloat(document.getElementById('amount').value),
            category: this.sanitizeInput(document.getElementById('category').value),
            remark: this.sanitizeInput(document.getElementById('remark').value || ''),
            date: document.getElementById('date').value,
            timestamp: new Date().toISOString()
        };
        
        // Add update information if updating
        if (this.isUpdating && this.updateRowId) {
            data.updateRowId = this.updateRowId;
            data.action = 'update';
        } else {
            data.action = 'insert';
        }
        
        return data;
    }
    
    validateForm(data) {
        if (!data.amount || data.amount <= 0) {
            this.showStatus('Please enter a valid amount', 'error');
            document.getElementById('amount').focus();
            return false;
        }
        
        if (data.amount > 999999.99) {
            this.showStatus('Amount cannot exceed RM 999,999.99', 'error');
            document.getElementById('amount').focus();
            return false;
        }
        
        if (!data.category || data.category === '') {
            this.showStatus('Please select a category', 'error');
            document.getElementById('category').focus();
            return false;
        }
        
        if (!data.date) {
            this.showStatus('Please select a date', 'error');
            document.getElementById('date').focus();
            return false;
        }
        
        const selectedDate = new Date(data.date);
        const today = new Date();
        const futureLimit = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000)); // 30 days from now
        
        if (selectedDate > futureLimit) {
            this.showStatus('Date cannot be more than 30 days in the future', 'error');
            document.getElementById('date').focus();
            return false;
        }
        
        if (data.remark && data.remark.length > 200) {
            this.showStatus('Remark cannot exceed 200 characters', 'error');
            document.getElementById('remark').focus();
            return false;
        }
        
        return true;
    }
    
    async sendToGoogleSheets(data, retryCount = 0) {
        const GOOGLE_SCRIPT_URL = this.getGoogleScriptUrl();
        const MAX_RETRIES = 3;
        
        console.log(`Sending to Google Sheets (attempt ${retryCount + 1}):`, data);
        
        try {
            // Try JSONP first to avoid CORS issues
            const result = await this.sendViaJSONP(GOOGLE_SCRIPT_URL, data);
            console.log('Google Sheets response (JSONP):', result);
            
            if (!result.success && result.error) {
                throw new Error(`Server error: ${result.error}`);
            }
            
            return result;
        } catch (jsonpError) {
            console.warn('JSONP failed, trying fetch:', jsonpError);
            
            try {
                // Fallback to fetch
                const response = await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                console.log('Response status:', response.status);
                
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Response error:', errorText);
                    throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
                }
                
                const result = await response.json();
                console.log('Google Sheets response (fetch):', result);
                return result;
                
            } catch (fetchError) {
                // Retry logic
                if (retryCount < MAX_RETRIES) {
                    console.log(`Retrying in ${(retryCount + 1) * 1000}ms...`);
                    await this.delay((retryCount + 1) * 1000);
                    return this.sendToGoogleSheets(data, retryCount + 1);
                }
                
                // Final error handling
                const errorMessage = this.getErrorMessage(fetchError);
                console.error('Final attempt failed:', errorMessage);
                throw new Error(errorMessage);
            }
        }
    }
    
    getErrorMessage(error) {
        if (error.message.includes('Failed to fetch')) {
            return 'Network connection failed. Please check your internet connection and try again.';
        } else if (error.message.includes('CORS')) {
            return 'Unable to connect to Google Sheets. Please try again later.';
        } else if (error.message.includes('timeout')) {
            return 'Request timed out. Please try again.';
        } else if (error.message.includes('500')) {
            return 'Google Sheets is temporarily unavailable. Please try again in a few minutes.';
        }
        return error.message || 'An unexpected error occurred. Please try again.';
    }
    
    sendViaJSONP(url, data) {
        return new Promise((resolve, reject) => {
            // Create unique callback name
            const callbackName = 'jsonp_callback_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
            
            // Create script element
            const script = document.createElement('script');
            script.async = true;
            
            // Cleanup function
            const cleanup = () => {
                if (script.parentNode) {
                    script.parentNode.removeChild(script);
                }
                delete window[callbackName];
            };
            
            // Set global callback function
            window[callbackName] = function(response) {
                cleanup();
                
                if (response && response.success !== false) {
                    resolve(response);
                } else {
                    reject(new Error(response?.error || 'Server returned an error'));
                }
            };
            
            // Handle script load errors
            script.onerror = function() {
                cleanup();
                reject(new Error('Failed to load script - check network connection'));
            };
            
            // Build URL with parameters - use form encoding for better compatibility
            const params = new URLSearchParams();
            Object.keys(data).forEach(key => {
                params.append(key, typeof data[key] === 'object' ? JSON.stringify(data[key]) : data[key]);
            });
            params.append('callback', callbackName);
            
            script.src = url + '?' + params.toString();
            
            // Add script to head
            document.head.appendChild(script);
            
            // Set timeout with cleanup
            setTimeout(() => {
                if (window[callbackName]) {
                    cleanup();
                    reject(new Error('Request timed out after 15 seconds'));
                }
            }, 15000); // 15 second timeout
        });
    }
    
    resetForm() {
        this.form.reset();
        this.isUpdating = false;
        this.updateRowId = null;
        
        // Reset date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
        
        // Reset button text
        this.updateButtonText();
    }
    
    updateButtonText() {
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoading = this.submitBtn.querySelector('.btn-loading');
        
        if (this.isUpdating) {
            btnText.textContent = 'Update Expense';
            btnLoading.textContent = 'Updating...';
        } else {
            btnText.textContent = 'Send to Google Sheets';
            btnLoading.textContent = 'Sending...';
        }
    }
    
    enableUpdateMode(rowId, expenseData) {
        this.isUpdating = true;
        this.updateRowId = rowId;
        
        // Fill form with existing data
        document.getElementById('amount').value = expenseData.amount;
        document.getElementById('category').value = expenseData.category;
        document.getElementById('remark').value = expenseData.remark || '';
        document.getElementById('date').value = expenseData.date;
        
        this.updateButtonText();
        this.showStatus('Editing expense - modify fields and submit to update', 'info');
        
        // Scroll to form
        this.form.scrollIntoView({ behavior: 'smooth' });
    }
    
    setLoading(loading) {
        if (loading) {
            this.submitBtn.disabled = true;
            this.submitBtn.classList.add('loading');
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.classList.remove('loading');
        }
    }
    
    showStatus(message, type) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = `status-message ${type}`;
        this.statusDiv.style.display = 'block';
        
        // Auto-hide success messages after 3 seconds
        if (type === 'success') {
            setTimeout(() => {
                this.statusDiv.style.display = 'none';
            }, 3000);
        }
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ExpenseTracker();
});