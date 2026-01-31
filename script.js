// ===================================
// CONFIGURATION
// ===================================

// IMPORTANT: Replace this URL with your Google Apps Script Web App URL
// Instructions for getting this URL are in the deployment guide
const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

// ===================================
// DOM ELEMENTS
// ===================================

const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const btnLoader = document.getElementById('btnLoader');
const successMessage = document.getElementById('successMessage');
const registerAnotherBtn = document.getElementById('registerAnother');
const toggleAdminBtn = document.getElementById('toggleAdmin');
const toggleAdminText = document.getElementById('toggleAdminText');
const adminSection = document.getElementById('adminSection');
const refreshDataBtn = document.getElementById('refreshData');
const dataTableBody = document.getElementById('dataTableBody');
const totalRegistrationsEl = document.getElementById('totalRegistrations');
const todayRegistrationsEl = document.getElementById('todayRegistrations');

// Form inputs
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const eventNameInput = document.getElementById('eventName');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const eventError = document.getElementById('eventError');

// ===================================
// VALIDATION FUNCTIONS
// ===================================

/**
 * Validate name field - must be at least 2 characters
 */
function validateName(name) {
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        return 'Name can only contain letters, spaces, hyphens, and apostrophes';
    }
    return '';
}

/**
 * Validate email format using regex
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

/**
 * Validate phone number - basic format check
 */
function validatePhone(phone) {
    // Remove all non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, '');
    
    if (digitsOnly.length < 10) {
        return 'Phone number must be at least 10 digits';
    }
    if (digitsOnly.length > 15) {
        return 'Phone number seems too long';
    }
    return '';
}

/**
 * Validate event selection
 */
function validateEvent(event) {
    if (!event || event === '') {
        return 'Please select an event';
    }
    return '';
}

/**
 * Display error message for a field
 */
function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.parentElement.querySelector('.form-input').style.borderColor = '#ff6b6b';
}

/**
 * Clear error message for a field
 */
function clearError(errorElement) {
    errorElement.textContent = '';
    errorElement.parentElement.querySelector('.form-input').style.borderColor = '#e5e8ed';
}

/**
 * Validate entire form and return true if valid
 */
function validateForm() {
    let isValid = true;
    
    // Validate name
    const nameErr = validateName(nameInput.value);
    if (nameErr) {
        showError(nameError, nameErr);
        isValid = false;
    } else {
        clearError(nameError);
    }
    
    // Validate email
    const emailErr = validateEmail(emailInput.value);
    if (emailErr) {
        showError(emailError, emailErr);
        isValid = false;
    } else {
        clearError(emailError);
    }
    
    // Validate phone
    const phoneErr = validatePhone(phoneInput.value);
    if (phoneErr) {
        showError(phoneError, phoneErr);
        isValid = false;
    } else {
        clearError(phoneError);
    }
    
    // Validate event
    const eventErr = validateEvent(eventNameInput.value);
    if (eventErr) {
        showError(eventError, eventErr);
        isValid = false;
    } else {
        clearError(eventError);
    }
    
    return isValid;
}

// ===================================
// FORM SUBMISSION
// ===================================

/**
 * Handle form submission
 */
async function handleSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    
    // Prepare form data
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        eventName: eventNameInput.value,
        timestamp: new Date().toISOString()
    };
    
    try {
        // Send data to Google Apps Script
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Required for Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        // Note: With 'no-cors' mode, we can't read the response
        // We'll assume success if no error was thrown
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('An error occurred while submitting the form. Please try again.');
    } finally {
        // Remove loading state
        submitBtn.classList.remove('loading');
    }
}

/**
 * Show success message and hide form
 */
function showSuccessMessage() {
    form.classList.add('hide');
    successMessage.classList.add('show');
}

/**
 * Hide success message and show form (for registering another person)
 */
function hideSuccessMessage() {
    form.classList.remove('hide');
    successMessage.classList.remove('show');
}

// ===================================
// ADMIN DASHBOARD FUNCTIONS
// ===================================

/**
 * Toggle admin dashboard visibility
 */
function toggleAdminDashboard() {
    if (adminSection.classList.contains('show')) {
        adminSection.classList.remove('show');
        toggleAdminText.textContent = 'Show Admin Dashboard';
    } else {
        adminSection.classList.add('show');
        toggleAdminText.textContent = 'Hide Admin Dashboard';
        // Load data when showing dashboard
        loadRegistrationData();
    }
}

/**
 * Load registration data from Google Sheets
 */
async function loadRegistrationData() {
    try {
        // Fetch data from Google Apps Script
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?action=getData`);
        const data = await response.json();
        
        // Update statistics
        updateStatistics(data);
        
        // Populate table
        populateTable(data);
        
    } catch (error) {
        console.error('Error loading data:', error);
        dataTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="no-data">
                    Error loading data. Make sure your Google Apps Script is properly configured.
                </td>
            </tr>
        `;
    }
}

/**
 * Update statistics cards
 */
function updateStatistics(data) {
    const total = data.length;
    const today = getTodayRegistrations(data);
    
    totalRegistrationsEl.textContent = total;
    todayRegistrationsEl.textContent = today;
}

/**
 * Get count of registrations from today
 */
function getTodayRegistrations(data) {
    const today = new Date().toDateString();
    return data.filter(item => {
        const itemDate = new Date(item.timestamp).toDateString();
        return itemDate === today;
    }).length;
}

/**
 * Populate table with registration data
 */
function populateTable(data) {
    if (!data || data.length === 0) {
        dataTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="no-data">No registrations yet</td>
            </tr>
        `;
        return;
    }
    
    // Sort by timestamp (newest first)
    data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Generate table rows
    const rows = data.map(item => `
        <tr>
            <td>${escapeHtml(item.name)}</td>
            <td>${escapeHtml(item.email)}</td>
            <td>${escapeHtml(item.phone)}</td>
            <td>${escapeHtml(item.eventName)}</td>
            <td>${formatTimestamp(item.timestamp)}</td>
        </tr>
    `).join('');
    
    dataTableBody.innerHTML = rows;
}

/**
 * Format timestamp for display
 */
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================================
// REAL-TIME VALIDATION
// ===================================

// Add real-time validation on blur
nameInput.addEventListener('blur', () => {
    const error = validateName(nameInput.value);
    if (error) {
        showError(nameError, error);
    } else {
        clearError(nameError);
    }
});

emailInput.addEventListener('blur', () => {
    const error = validateEmail(emailInput.value);
    if (error) {
        showError(emailError, error);
    } else {
        clearError(emailError);
    }
});

phoneInput.addEventListener('blur', () => {
    const error = validatePhone(phoneInput.value);
    if (error) {
        showError(phoneError, error);
    } else {
        clearError(phoneError);
    }
});

eventNameInput.addEventListener('change', () => {
    const error = validateEvent(eventNameInput.value);
    if (error) {
        showError(eventError, error);
    } else {
        clearError(eventError);
    }
});

// ===================================
// EVENT LISTENERS
// ===================================

// Form submission
form.addEventListener('submit', handleSubmit);

// Register another person button
registerAnotherBtn.addEventListener('click', hideSuccessMessage);

// Toggle admin dashboard
toggleAdminBtn.addEventListener('click', toggleAdminDashboard);

// Refresh data button
refreshDataBtn.addEventListener('click', loadRegistrationData);

// ===================================
// PHONE NUMBER FORMATTING (OPTIONAL)
// ===================================

/**
 * Auto-format phone number as user types (US format)
 * This is optional but improves UX
 */
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
            value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        }
    }
    
    e.target.value = value;
});

// ===================================
// INITIALIZATION
// ===================================

console.log('Event Registration App Initialized');
console.log('Remember to update GOOGLE_SCRIPT_URL with your actual Google Apps Script URL');
