# Doggy Tales Whistler - Website Replica

This is an HTML/CSS replica of the Doggy Tales Whistler dog walking and pet sitting service website. You can now edit and customize this locally!

## Project Structure

```
DoggyTalesWhistler/
├── index.html                    # Homepage
├── assets/
│   ├── css/
│   │   └── style.css            # Main stylesheet
│   ├── js/
│   │   └── main.js              # JavaScript functionality
│   └── images/                  # Image placeholder directory
├── pages/
│   ├── about-us.html            # About the company
│   ├── services.html            # Detailed services page
│   ├── our-dog-walkers.html     # Team page
│   ├── dog-training.html        # Dog training programs
│   └── faqs.html                # Frequently asked questions
├── blog/
│   ├── index.html               # Blog listing page
│   ├── bear-safety.html         # Sample blog post
│   └── extreme-cold.html        # Sample blog post
└── README.md                    # This file
```

## Pages Included

### Main Pages
- **index.html** - Homepage with services overview, testimonials, and call-to-action
- **pages/about-us.html** - Company history, philosophy, and certifications
- **pages/services.html** - Detailed information on all services offered
- **pages/our-dog-walkers.html** - Team member profiles and qualifications
- **pages/dog-training.html** - Professional dog training programs
- **pages/faqs.html** - Comprehensive FAQ section with collapsible questions
- **blog/index.html** - Blog post listing with links to articles
- **blog/bear-safety.html** - Sample blog post on bear safety
- **blog/extreme-cold.html** - Sample blog post on winter safety

## Features

### Design
- Clean, modern, professional design
- Fully responsive (mobile, tablet, desktop)
- Color scheme: Dark blue (#2c3e50), red accent (#e74c3c), light blue (#3498db)
- Easy-to-read typography with good contrast

### Components
- **Header** - Sticky navigation with logo and menu
- **Hero Sections** - Eye-catching banner sections on each page
- **Service Cards** - Grid layout of services with pricing and details
- **Testimonials** - Customer review cards with star ratings
- **Team Section** - Team member profiles with certifications
- **FAQ Accordion** - Expandable/collapsible FAQ items
- **Blog Cards** - Blog post preview cards with dates and links
- **Footer** - Comprehensive footer with links and social media

### Styling Features
- CSS Grid and Flexbox layouts
- Smooth transitions and hover effects
- Color variables for easy customization
- Mobile-first responsive design
- Box shadows and border radius for depth

## Making Changes

### Edit Text Content
Simply open any `.html` file and edit the text within the HTML elements. All content is clearly structured.

### Change Colors
Edit the CSS variables at the top of `assets/css/style.css`:
```css
:root {
  --primary-color: #2c3e50;
  --secondary-color: #e74c3c;
  --accent-color: #3498db;
  /* ... more colors ... */
}
```

### Add Images
1. Place images in the `assets/images/` folder
2. Update the image paths in HTML files
3. Replace placeholder URLs (currently using `https://via.placeholder.com/`)

### Create New Pages
1. Copy an existing page as a template
2. Update the title, header, and content
3. Add navigation links in the header to point to your new page
4. Update footer links if needed

### Add Blog Posts
1. Create a new HTML file in the `blog/` folder
2. Use `blog/bear-safety.html` or `blog/extreme-cold.html` as a template
3. Add the post to `blog/index.html` in the blog grid

## Customization Ideas

### Easy Changes
- [ ] Update the company name and branding
- [ ] Change pricing in service cards
- [ ] Update team member names and photos
- [ ] Add more testimonials
- [ ] Create more blog posts
- [ ] Update service descriptions
- [ ] Add actual images instead of placeholders
- [ ] Update social media links
- [ ] Customize color scheme

### More Advanced Changes
- [ ] Add a contact form with backend integration
- [ ] Implement online booking system
- [ ] Add image gallery or carousel
- [ ] Create user accounts and reviews
- [ ] Add email newsletter signup
- [ ] Integrate with external booking tools
- [ ] Add search functionality
- [ ] Create admin panel for content management

## Current Placeholder Links

These external links are pointing to the original services:
- Google Forms Booking: `https://docs.google.com/forms/...`
- PetPocketBook Appointments: `https://www.petpocketbook.com/portal/appointments`
- Modern Dog Training: `https://www.moderndogtraining.ca/`
- Social Media: Facebook and Instagram links

You can update these to point to your own services!

## Tips for Local Testing

1. **Open files locally:**
   - Double-click any `.html` file to open it in your browser
   - Or use a local server (e.g., `python -m http.server` or VS Code Live Server)

2. **Check navigation:**
   - All links should work correctly within the site
   - External links (like booking forms) will point to the original site

3. **Test responsiveness:**
   - Open browser DevTools (F12) and toggle device toolbar
   - Test on various screen sizes

4. **Update paths if moving files:**
   - All paths are relative (e.g., `../assets/css/style.css`)
   - Make sure the folder structure stays the same

## Browser Compatibility

This site works with all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

Consider adding:
- Service booking form
- Customer review submission
- Blog comment system
- Photo gallery
- Employee login area
- Admin content management system
- Email notification system
- Online payment processing

## Questions or Issues?

If you need help editing specific pages or customizing the design, let me know what changes you'd like to make!

---

**Last Updated:** February 2024
**Website Version:** 1.0
