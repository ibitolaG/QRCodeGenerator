# QR Code Generator Web App

A simple, beautiful web app to generate QR codes with customizable colors and transparent backgrounds.

## Features

- Generate QR codes from any URL or text
- Customize QR code color
- Optional transparent background
- Download QR codes as PNG images
- Responsive design
- No server required - runs entirely in the browser

## How to Deploy to Netlify

### Method 1: Drag and Drop (Easiest)

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up or log in
3. Click "Add new site" → "Deploy manually"
4. Drag and drop all three files (`index.html`, `style.css`, `app.js`) into the upload area
5. Your site will be live in seconds!

### Method 2: GitHub Integration

1. Create a new GitHub repository
2. Upload all three files to the repository
3. Go to [Netlify](https://www.netlify.com/)
4. Click "Add new site" → "Import an existing project"
5. Choose GitHub and select your repository
6. Click "Deploy site"

### Method 3: Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Navigate to your project folder:
   ```bash
   cd /path/to/your/qr-app
   ```

3. Deploy:
   ```bash
   netlify deploy
   ```

4. For production:
   ```bash
   netlify deploy --prod
   ```

## Files Structure

```
qr-code-generator/
├── index.html    # Main HTML file
├── style.css     # Styles
└── app.js        # JavaScript logic
```

## Usage

1. Enter a URL or text in the input field
2. Customize the QR code color if desired
3. Choose whether you want a transparent background
4. Click "Generate QR Code"
5. Download your QR code

## Local Testing

Simply open `index.html` in any modern web browser. No server required!

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- QRCode.js library

## Browser Support

Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

Free to use and modify!
