// State management
let currentUser = null;
let locationData = null;

// DOM elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const languageOverrideInput = document.getElementById('languageOverride');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const messageBox = document.getElementById('messageBox');
const loadingIndicator = document.getElementById('loadingIndicator');
const geoPanel = document.getElementById('geoPanel');
const geoInfo = document.getElementById('geoInfo');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

// API endpoints
const IP_API_URL = 'http://ip-api.com/json/';
const HELLO_SALUT_URL = 'https://fourtonfish.com/hellosalut/?lang=';

// Language code mapping for IP-API country codes
const countryToLanguageMap = {
    'US': 'en', 'GB': 'en', 'CA': 'en', 'AU': 'en', 'NZ': 'en',
    'FR': 'fr', 'BE': 'fr', 'CH': 'fr',
    'ES': 'es', 'MX': 'es', 'AR': 'es', 'CO': 'es',
    'DE': 'de', 'AT': 'de',
    'IT': 'it',
    'JP': 'ja',
    'CN': 'zh', 'TW': 'zh', 'HK': 'zh',
    'RU': 'ru',
    'PT': 'pt', 'BR': 'pt',
    'KR': 'ko'
};

// Initialize event listeners
loginForm.addEventListener('submit', handleLogin);
logoutBtn.addEventListener('click', handleLogout);

// Clear error styling on input
usernameInput.addEventListener('input', () => clearError(usernameInput, usernameError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

/**
 * Decode HTML entities in text
 * @param {string} text - Text containing HTML entities
 * @returns {string} Decoded text
 */
function decodeHTMLEntities(text) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
}

/**
 * Fetch user's geolocation data from IP-API
 * @returns {Promise<Object>} Location data object
 */
async function getUserLocation() {
    try {
        const response = await fetch(IP_API_URL);
        if (!response.ok) {
            throw new Error('Failed to fetch location data');
        }
        const data = await response.json();

        if (data.status === 'fail') {
            throw new Error(data.message || 'Location lookup failed');
        }

        return {
            ip: data.query,
            city: data.city,
            region: data.regionName,
            country: data.country,
            countryCode: data.countryCode,
            zip: data.zip,
            lat: data.lat,
            lon: data.lon,
            timezone: data.timezone
        };
    } catch (error) {
        console.error('Error fetching location:', error);
        // Fallback data for testing
        return {
            ip: '0.0.0.0',
            city: 'Unknown',
            region: 'Unknown',
            country: 'United States',
            countryCode: 'US',
            zip: '00000',
            lat: 0,
            lon: 0,
            timezone: 'UTC'
        };
    }
}

/**
 * Fetch greeting in specified language
 * @param {string} languageCode - ISO language code
 * @returns {Promise<string>} Greeting text
 */
async function getGreeting(languageCode) {
    try {
        const response = await fetch(`${HELLO_SALUT_URL}${languageCode}`);
        if (!response.ok) {
            throw new Error('Failed to fetch greeting');
        }
        const data = await response.json();

        if (data.hello) {
            return decodeHTMLEntities(data.hello);
        }

        throw new Error('No greeting found');
    } catch (error) {
        console.error('Error fetching greeting:', error);
        // Fallback greetings
        const fallbackGreetings = {
            'en': 'Hello',
            'fr': 'Bonjour',
            'es': 'Hola',
            'de': 'Hallo',
            'it': 'Ciao',
            'ja': 'こんにちは',
            'zh': '你好',
            'ru': 'Привет',
            'pt': 'Olá',
            'ko': '안녕하세요'
        };
        return fallbackGreetings[languageCode] || 'Hello';
    }
}

/**
 * Validate form inputs
 * @returns {boolean} True if valid, false otherwise
 */
function validateInputs() {
    let isValid = true;

    // Clear previous errors
    clearError(usernameInput, usernameError);
    clearError(passwordInput, passwordError);

    // Validate username
    if (!usernameInput.value.trim()) {
        showError(usernameInput, usernameError, 'Username is required');
        isValid = false;
    }

    // Validate password
    if (!passwordInput.value.trim()) {
        showError(passwordInput, passwordError, 'Password is required');
        isValid = false;
    }

    return isValid;
}

/**
 * Show error for input field
 * @param {HTMLElement} input - Input element
 * @param {HTMLElement} errorElement - Error message element
 * @param {string} message - Error message
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
}

/**
 * Clear error for input field
 * @param {HTMLElement} input - Input element
 * @param {HTMLElement} errorElement - Error message element
 */
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Display message to user
 * @param {string} message - Message text
 * @param {string} type - Message type (success, error, info)
 */
function showMessage(message, type = 'info') {
    messageBox.textContent = message;
    messageBox.className = `message-box show ${type}`;
}

/**
 * Hide message box
 */
function hideMessage() {
    messageBox.className = 'message-box';
}

/**
 * Show loading indicator
 */
function showLoading() {
    loadingIndicator.classList.add('show');
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    loadingIndicator.classList.remove('show');
}

/**
 * Display geolocation information
 * @param {Object} location - Location data object
 */
function displayGeoInfo(location) {
    const geoItems = [
        { label: 'IP Address', value: location.ip },
        { label: 'City', value: location.city },
        { label: 'Region', value: location.region },
        { label: 'Country', value: location.country },
        { label: 'ZIP Code', value: location.zip },
        { label: 'Coordinates', value: `${location.lat}, ${location.lon}` },
        { label: 'Timezone', value: location.timezone }
    ];

    geoInfo.innerHTML = geoItems.map(item => `
        <div class="geo-item">
            <span class="geo-label">${item.label}:</span>
            <span class="geo-value">${item.value}</span>
        </div>
    `).join('');

    geoPanel.classList.add('show');
}

/**
 * Hide geolocation panel
 */
function hideGeoInfo() {
    geoPanel.classList.remove('show');
    geoInfo.innerHTML = '<p class="geo-placeholder">Login to see your location details</p>';
}

/**
 * Handle login form submission
 * @param {Event} e - Form submit event
 */
async function handleLogin(e) {
    e.preventDefault();

    // Validate inputs
    if (!validateInputs()) {
        return;
    }

    const username = usernameInput.value.trim();
    const languageOverride = languageOverrideInput.value.trim();

    // Disable form during processing
    loginBtn.disabled = true;
    hideMessage();
    showLoading();

    try {
        // Fetch location data
        locationData = await getUserLocation();

        // Determine language code
        let languageCode;
        if (languageOverride) {
            languageCode = languageOverride.toLowerCase();
        } else {
            languageCode = countryToLanguageMap[locationData.countryCode] || 'en';
        }

        // Fetch greeting
        const greeting = await getGreeting(languageCode);

        // Update state
        currentUser = username;

        // Update UI
        hideLoading();
        showMessage(`${greeting} ${username}, you have successfully logged in!`, 'success');
        displayGeoInfo(locationData);

        // Update button states
        loginBtn.disabled = true;
        logoutBtn.disabled = false;

        // Disable inputs
        usernameInput.disabled = true;
        passwordInput.disabled = true;
        languageOverrideInput.disabled = true;

    } catch (error) {
        console.error('Login error:', error);
        hideLoading();
        showMessage('An error occurred during login. Please try again.', 'error');
        loginBtn.disabled = false;
    }
}

/**
 * Handle logout
 */
function handleLogout() {
    if (!currentUser) return;

    const username = currentUser;

    // Reset state
    currentUser = null;
    locationData = null;

    // Reset form
    loginForm.reset();
    usernameInput.disabled = false;
    passwordInput.disabled = false;
    languageOverrideInput.disabled = false;

    // Update button states
    loginBtn.disabled = false;
    logoutBtn.disabled = true;

    // Hide geo info
    hideGeoInfo();

    // Show goodbye message
    showMessage(`Have a great day ${username}!`, 'info');
}
