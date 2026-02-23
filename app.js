let qrCodeInstance = null;

// DOM Elements
const dataInput = document.getElementById('dataInput');
const fillColorInput = document.getElementById('fillColor');
const bgColorInput = document.getElementById('bgColor');
const transparentBgCheckbox = document.getElementById('transparentBg');
const bgColorGroup = document.getElementById('bgColorGroup');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const outputSection = document.getElementById('outputSection');
const qrcodeDiv = document.getElementById('qrcode');

// Toggle background color option visibility
transparentBgCheckbox.addEventListener('change', (e) => {
    if (e.target.checked) {
        bgColorGroup.style.display = 'none';
    } else {
        bgColorGroup.style.display = 'block';
    }
});

// Generate QR Code
generateBtn.addEventListener('click', generateQRCode);

// Allow Enter key to generate
dataInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateQRCode();
    }
});

function generateQRCode() {
    const data = dataInput.value.trim();
    
    if (!data) {
        alert('Please enter a URL or text!');
        return;
    }
    
    // Clear previous QR code
    qrcodeDiv.innerHTML = '';
    
    // Get colors
    const fillColor = fillColorInput.value;
    const isTransparent = transparentBgCheckbox.checked;
    const bgColor = isTransparent ? 'rgba(0,0,0,0)' : bgColorInput.value;
    
    // Generate new QR code
    qrCodeInstance = new QRCode(qrcodeDiv, {
        text: data,
        width: 256,
        height: 256,
        colorDark: fillColor,
        colorLight: bgColor,
        correctLevel: QRCode.CorrectLevel.L
    });
    
    // Show output section
    outputSection.style.display = 'block';
    
    // Smooth scroll to QR code
    setTimeout(() => {
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Download QR Code
downloadBtn.addEventListener('click', () => {
    const canvas = qrcodeDiv.querySelector('canvas');
    const img = qrcodeDiv.querySelector('img');
    
    if (canvas) {
        downloadCanvas(canvas);
    } else if (img) {
        downloadImage(img);
    }
});

function downloadCanvas(canvas) {
    // Check if background should be transparent
    const isTransparent = transparentBgCheckbox.checked;
    
    if (isTransparent) {
        // Create a new canvas with transparency
        const newCanvas = document.createElement('canvas');
        newCanvas.width = canvas.width;
        newCanvas.height = canvas.height;
        const ctx = newCanvas.getContext('2d');
        
        // Draw the QR code
        ctx.drawImage(canvas, 0, 0);
        
        // Get image data and make background transparent
        const imageData = ctx.getImageData(0, 0, newCanvas.width, newCanvas.height);
        const data = imageData.data;
        
        // Get the background color from the original canvas
        const bgColorRGB = hexToRgb(bgColorInput.value);
        
        for (let i = 0; i < data.length; i += 4) {
            // If pixel is close to the background color, make it transparent
            if (Math.abs(data[i] - bgColorRGB.r) < 10 &&
                Math.abs(data[i + 1] - bgColorRGB.g) < 10 &&
                Math.abs(data[i + 2] - bgColorRGB.b) < 10) {
                data[i + 3] = 0; // Set alpha to 0 (transparent)
            }
        }
        
        ctx.putImageData(imageData, 0, 0);
        
        // Download the new canvas
        const link = document.createElement('a');
        link.download = 'qrcode.png';
        link.href = newCanvas.toDataURL('image/png');
        link.click();
    } else {
        // Download as is
        const link = document.createElement('a');
        link.download = 'qrcode.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

function downloadImage(img) {
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = img.src;
    link.click();
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Generate QR code on page load with default value
window.addEventListener('load', () => {
    if (dataInput.value) {
        generateQRCode();
    }
});
