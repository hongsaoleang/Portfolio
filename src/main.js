import { createApp } from 'vue'
import App from './App.vue'

// Import Bootstrap CSS and JS bundle
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Import our custom pro-style CSS (We will create this in Step 3)
import './assets/main.css'


createApp(App).mount('#app')
const createStyledFavicon = (src) => {
  const canvas = document.createElement('canvas');
  canvas.width = 80;
  canvas.height = 64
  const ctx = canvas.getContext('2d');
  const img = new Image();

  img.onload = () => {
    // 1. Create a circular clipping path (The Border Radius)
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // 2. Draw the image into that circle
    ctx.drawImage(img, 0, 0, 64, 64);

    // 3. Add a clean border (Optional "Clean" style)
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0dcaf0'; // Your theme's info color
    ctx.stroke();

    // 4. Update the <link> tag
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.getElementsByTagName('head')[0].appendChild(link);
    }
    link.href = canvas.toDataURL('image/png');
  };

  img.src = src;
};

// Call the function with your image path
createStyledFavicon('/images/photo.jpg');