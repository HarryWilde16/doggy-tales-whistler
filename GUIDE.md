# Doggy Tales Whistler v2 - Complete Guide

## Website Overview

Welcome to the Doggy Tales Whistler website - a professional dog walking and pet sitting service website designed for local use. This is a complete HTML/CSS/JavaScript website that runs entirely locally on your computer.

## Project Structure

```
DoggyTalesWhistler/
├── index.html                 # Homepage
├── pages/
│   ├── about-us.html          # About the company
│   ├── services.html          # Service details & pricing
│   ├── our-dog-walkers.html   # Team member profiles
│   ├── dog-training.html      # Dog training services
│   └── faqs.html              # Frequently asked questions
├── blog/
│   ├── index.html             # Blog post listings
│   ├── bear-safety.html       # Blog post 1
│   ├── extreme-cold.html      # Blog post 2
│   ├── dog-body-language.html # Blog post 3
│   ├── whistler-trails.html   # Blog post 4
│   ├── mushrooms.html         # Blog post 5
│   └── heat-safety.html       # Blog post 6
├── assets/
│   ├── css/
│   │   ├── style-v2.css       # Main v2 stylesheet (ACTIVE)
│   │   └── style.css          # Original v1 stylesheet (backup)
│   ├── js/
│   │   └── main.js            # JavaScript functionality
│   └── images/                # Images folder (for future use)
├── README.md                  # Original documentation
├── V2_UPDATES.md             # v2 Changelog
└── GUIDE.md                  # This file
```

## How to Open the Website

### Option 1: Direct File Open (Simplest)
1. Navigate to: `c:\Users\harry\OneDrive\Desktop\DoggyTalesWhistler\`
2. Double-click `index.html`
3. Your default browser will open the website

### Option 2: Drag and Drop
1. Open your web browser (Chrome, Firefox, Safari, Edge)
2. Drag `index.html` into the browser window

### Option 3: Command Line
```powershell
# In PowerShell, navigate to the folder and run:
.\index.html
# Or open with specific browser:
chrome.exe .\index.html
firefox.exe .\index.html
```

## Features

### Navigation Menu
The header contains links to all main sections:
- **Home** - Homepage with services and testimonials
- **About Us** - Company history, philosophy, and certifications
- **Services** - Detailed service descriptions and pricing
- **Our Team** - Meet the dog walkers
- **Dog Training** - Training services and programs
- **FAQs** - Frequently asked questions with toggle answers
- **Blog** - Articles about dog care and Whistler
- **BOOK NOW** - Button linking to booking form

### Homepage Sections

1. **Hero Section**
   - Eye-catching header with main call-to-action
   - "Book a Dog Walk" button

2. **About Section**
   - Company description with image
   - Key information about services

3. **Services Section**
   - 6 main services displayed (can be scrolled)
   - Each with price and features
   - Alternating image/text layout

4. **Why Choose Us**
   - 6 feature cards highlighting differentiators
   - Icons and descriptions
   - Hover effects

5. **Testimonials**
   - 6 customer reviews
   - Star ratings
   - Responsive grid layout

6. **Call-to-Action**
   - "Ready to treat your pup?" section
   - Multiple action buttons

7. **Footer**
   - Company info and social links
   - Service links
   - Quick links
   - Certifications
   - Copyright notice

### Interactive Features

#### FAQ Accordion
- Click any question to reveal the answer
- Click again to hide
- Smooth animation transitions
- All FAQs can be expanded/collapsed independently

#### Hover Effects
- Navigation links have animated underline
- Service cards lift up when hovered
- Buttons have color changes and shadows
- Testimonial cards have shadow effects

#### Responsive Design
- Fully responsive on mobile, tablet, and desktop
- Breakpoints at 768px and 480px
- Dynamic grid layouts that adjust to screen size
- Touch-friendly on mobile devices

## Customization Guide

### Editing Colors

To change colors across the entire site, edit `assets/css/style-v2.css`:

```css
:root {
  --brand-dark: #333333;        /* Change to your primary color */
  --brand-tan: #d4a574;         /* Change button/accent color */
  --text-dark: #333333;         /* Change text color */
  --text-light: #666666;        /* Change secondary text */
  --accent-gold: #d4a574;       /* Change links/highlights */
  /* Other colors... */
}
```

### Editing Content

Simply open any HTML file and edit the text directly:

```html
<h1>We Love Dogs</h1>  <!-- Change this text -->
```

### Adding Services

To add a new service, edit `index.html` and add a new service item:

```html
<div class="service-item">
  <div class="service-image">🐕</div>  <!-- Change emoji -->
  <div class="service-content">
    <h3>Your Service Name</h3>
    <p>Description here...</p>
    <div class="price-tag">$XX.XX per unit</div>
    <!-- Add more details -->
  </div>
</div>
```

### Updating Blog Posts

Edit files in the `blog/` directory:

```html
<h1>Blog Post Title</h1>
<p class="blog-date">Date here</p>
<p>Your blog content...</p>
```

## Tips & Tricks

### Opening in Different Browsers

```powershell
# Chrome
start chrome.exe .\index.html

# Firefox
start firefox.exe .\index.html

# Edge
start msedge.exe .\index.html
```

### Using with a Local Server (Optional)

For more advanced use cases:

```powershell
# If you have Python installed:
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Editing in VS Code

1. Install VS Code
2. Open the DoggyTalesWhistler folder in VS Code
3. Right-click any HTML file and select "Open with Live Server"
4. Changes will auto-refresh in the browser

### Adding Images

1. Place images in `assets/images/` folder
2. Reference them in HTML with relative paths:

```html
<div class="service-image">
  <img src="../assets/images/your-image.jpg" alt="Description">
</div>
```

## File Sizes & Performance

- Main stylesheet: ~25KB
- JavaScript: ~3KB
- Total HTML pages: ~50KB
- Very fast loading - no external dependencies
- All assets are self-contained

## Browser Compatibility

Tested and compatible with:
- ✅ Google Chrome (latest)
- ✅ Mozilla Firefox (latest)
- ✅ Apple Safari (latest)
- ✅ Microsoft Edge (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

## Troubleshooting

### Images Not Loading
- Ensure image file paths are correct
- Use relative paths: `../assets/images/filename.jpg`
- Check that image files exist in the folder

### Styles Not Applying
- Make sure all CSS file links point to `style-v2.css`
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser

### Links Not Working
- Verify file paths are correct
- Use relative paths for local files
- Check that files actually exist in the folder

### Mobile View Issues
- Open the website on your phone
- Zoom out if text is too large
- Rotate device if display is cut off

## Keyboard Shortcuts (Browser)

- F5 - Refresh page
- Ctrl+- - Zoom out
- Ctrl++ - Zoom in
- Ctrl+0 - Reset zoom
- Ctrl+Shift+I - Open developer tools

## Advanced Features

### JavaScript Functions
The `assets/js/main.js` file includes:
- Smooth scroll behavior
- FAQ toggle functionality
- Form submission handling
- Active navigation highlighting

### CSS Variables
All colors are defined as CSS variables for easy theming:
```css
color: var(--text-dark);
background: var(--accent-gold);
border-color: var(--border-color);
```

### Responsive Grid System
Responsive layouts using CSS Grid:
```css
.services-container {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}
```

## Maintenance

### Regular Updates to Consider
- Update copyright year in footer
- Refresh testimonials periodically
- Update blog with new articles
- Modify pricing if needed
- Add seasonal content

### Backup Files
- Original `style.css` is backed up
- Keep README files for reference
- Save any edited files before major changes

## Contact & Support

For questions about:
- **Doggy Tales Whistler Services**: Visit the website
- **Website Customization**: Edit the HTML/CSS directly
- **Styling Issues**: Check `style-v2.css` or `V2_UPDATES.md`

## Version History

- **v1.0** - Initial website creation
- **v2.0** - Enhanced styling, new color scheme, improved typography, better layout (CURRENT)

---

**Happy Dog Walking! 🐕**

*Last Updated: 2024*
