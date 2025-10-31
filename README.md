# Hello App - Geolocation-Based Greeting Application

A beginner-friendly web application that provides personalized greetings in the user's native language based on their IP geolocation.

## Features

### Core Features

- Mock login system with username/password validation
- Automatic geolocation detection using IP-API service
- Native language greetings using Fourtonfish HelloSalut API
- HTML entity decoding for greeting messages
- Form validation with error handling and visual feedback
- Login/logout functionality with appropriate messaging
- Responsive design for desktop and mobile devices

### Bonus Features

- Language code override input field for testing different greetings
- Complete geolocation information display (IP, city, region, country, zip, coordinates, timezone)
- Loading states with modern UI animations
- Error handling with fallback data
- Smooth animations and transitions
- Modern gradient design

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- IP-API for geolocation
- HelloSalut API for multilingual greetings

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (required for CORS compatibility)

### Installation

1. Clone or download this repository to your local machine

2. Navigate to the project directory

3. Start a local web server. Choose one of the following methods:

   **Option A: Using Python (if installed)**

   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Option B: Using Node.js (if installed)**

   ```bash
   npx http-server -p 8000
   ```

   **Option C: Using PHP (if installed)**

   ```bash
   php -S localhost:8000
   ```

   **Option D: Using VS Code**

   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

4. Open your browser and navigate to:

   ```bash
   http://localhost:8000
   ```

## Usage Guide

### Login Process

1. Enter any username in the "Username" field
2. Enter any password in the "Password" field (this is a mock login, any value works)
3. (Optional) Enter a language code in the "Language Code Override" field to test specific greetings
4. Click the "Login" button

### What Happens After Login

- The app automatically detects your location based on your IP address
- It fetches a greeting in your native language (or the override language you specified)
- You'll see a success message: "[greeting] [username], you have successfully logged in!"
- Your complete geolocation information is displayed below the login form
- The login button becomes disabled and the logout button becomes active

### Logout Process

1. Click the "Logout" button
2. You'll see a goodbye message: "Have a great day [username]!"
3. The form resets and you can login again

## Testing Instructions

### Test Cases

#### 1. Empty Field Validation

- Leave username empty and click Login → Should show red border and error message
- Leave password empty and click Login → Should show red border and error message
- Leave both empty → Should show errors for both fields

#### 2. Successful Login Flow

- Enter username: "John"
- Enter password: "test123"
- Click Login
- Expected: Loading indicator appears, then success message with greeting in your native language

#### 3. Language Code Override Testing

Test different language codes by entering them in the override field:

| Language Code | Expected Greeting | Language   |
| ------------- | ----------------- | ---------- |
| en            | Hello             | English    |
| fr            | Bonjour           | French     |
| es            | Hola              | Spanish    |
| de            | Hallo             | German     |
| it            | Ciao              | Italian    |
| ja            | こんにちは        | Japanese   |
| zh            | 你好              | Chinese    |
| ru            | Привет            | Russian    |
| pt            | Olá               | Portuguese |
| ko            | 안녕하세요        | Korean     |

Example test:

- Username: "Marie"
- Password: "test"
- Language Override: "fr"
- Expected: "Bonjour Marie, you have successfully logged in!"

#### 4. Geolocation Information Display

After successful login, verify the following information is displayed:

- IP Address
- City
- Region
- Country
- ZIP Code
- Coordinates (latitude, longitude)
- Timezone

#### 5. Logout Functionality

- Login with username "Alex"
- Click Logout
- Expected: "Have a great day Alex!" message appears
- Form resets and all fields are enabled again

#### 6. Responsive Design Testing

- Test on desktop (1920x1080)
- Test on tablet (768px width)
- Test on mobile (375px width)
- Verify layout adapts properly at each breakpoint

### Error Handling Tests

#### Network Error Simulation

To test fallback behavior:

1. Disconnect from the internet
2. Try to login
3. The app should use fallback data and still function

#### Invalid Language Code

- Enter an invalid language code like "xyz"
- The app should fallback to "Hello" greeting

## API Documentation

### IP-API

- Endpoint: `http://ip-api.com/json/`
- Method: GET
- Response: JSON object with location data
- Rate Limit: 45 requests per minute

### HelloSalut API

- Endpoint: `https://fourtonfish.com/hellosalut/?lang=<code>`
- Method: GET
- Parameter: `lang` - ISO language code
- Response: JSON object with greeting

## Project Structure

```bash
hello-app/
│
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # Application logic and API integration
└── README.md          # Documentation (this file)
```

## Key Functions

### JavaScript Functions

- `getUserLocation()` - Fetches IP and location data from IP-API
- `getGreeting(languageCode)` - Gets localized greeting from HelloSalut API
- `decodeHTMLEntities(text)` - Decodes HTML entities in greeting text
- `validateInputs()` - Validates form fields and shows error messages
- `handleLogin(e)` - Handles complete login flow with API calls
- `handleLogout()` - Clears state and shows goodbye message
- `displayGeoInfo(location)` - Renders geolocation information
- `showMessage(message, type)` - Displays success/error/info messages
- `showLoading()` / `hideLoading()` - Controls loading indicator

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Known Limitations

1. IP-API has a rate limit of 45 requests per minute
2. Some corporate networks or VPNs may affect geolocation accuracy
3. The HelloSalut API may not support all language codes
4. This is a mock login system - no actual authentication is performed

## Troubleshooting

### Issue: CORS Error

**Solution:** Make sure you're running the app through a local web server, not by opening the HTML file directly.

### Issue: Location shows as "Unknown"

**Solution:** Check your internet connection. The app will use fallback data if the API is unreachable.

### Issue: Greeting not in expected language

**Solution:** Use the language code override field to manually specify the language code.

### Issue: Animations not working

**Solution:** Ensure you're using a modern browser that supports CSS animations.

## Future Enhancements

- Real authentication system with backend
- User preferences storage (localStorage)
- More language support
- Weather information integration
- Time-based greetings (Good morning, Good evening)
- User profile pictures
- Remember me functionality

## License

This project is open source and available for educational purposes.

## Credits

- Geolocation data provided by [IP-API](http://ip-api.com)
- Greeting translations provided by [Fourtonfish HelloSalut API](https://fourtonfish.com/hellosalut/)

## Support

For issues or questions, please refer to the testing instructions above or check the browser console for error messages.

---

**Happy Coding!** 🌍👋
