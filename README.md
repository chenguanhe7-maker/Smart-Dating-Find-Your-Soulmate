# Smart Dating Platform - Basic Prototype

This is a university assignment project, a basic prototype of a smart dating platform created using HTML, CSS, and JavaScript.

## Project Features

- ✅ **Homepage**: Welcome information and navigation links
- ✅ **User Registration and Login**: Basic user authentication functionality
- ✅ **User Directory**: List of matchable users, searchable by age, gender, hobbies, and interests
- ✅ **Matching System**: Simple interface to match users
- ✅ **Real-time Chat**: Enable real-time messaging between matched users
- ✅ **Feedback & Reviews**: Section for users to leave matching reviews
- ✅ **Contact Us**: Customer support details
- ✅ **About Us**: Brief description of the smart dating platform and its purpose

## File Structure

```
work/
├── index.html          # Homepage
├── register.html       # User registration page
├── login.html          # User login page
├── users.html          # User directory page
├── matching.html       # Matching system page
├── chat.html           # Real-time chat page
├── feedback.html       # Feedback and reviews page
├── about.html          # About us page
├── contact.html        # Contact us page
├── css/
│   └── style.css      # Stylesheet file
├── js/
│   └── script.js      # JavaScript functionality file
└── README.md          # Project documentation
```

## Technical Features

- **Responsive Design**: Supports access from various devices
- **Modern UI**: Uses gradient colors and animation effects
- **Interactive Features**: Form validation, search filtering, chat simulation, etc.
- **No Backend Dependency**: Pure frontend implementation, no server support required

## Usage Instructions

1. Open the `index.html` file directly in your browser
2. Or run using a local server

### Running with Local Server

```bash
# Start local server using Python
cd work
python -m http.server 8000

# Or use Node.js http-server
npx http-server -p 8000
```

Then access `http://localhost:8000` in your browser

## Important Notes

- This is a prototype project and does not include real backend functionality
- All data is simulated and will not be persisted
- Chat functionality is simulated and does not support real-time communication
- Form submissions are for frontend validation only and will not be sent to a server

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development Notes

Project uses pure frontend technology stack:
- HTML5
- CSS3 (including Flexbox and Grid layouts)
- JavaScript (ES6+)
- Font Awesome icon library
