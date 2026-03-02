# EJRAA CO. — Website Clone

A professional, production-ready, RTL (Right-to-Left) Arabic website clone for EJRAA CO., a business and government services clearing agency. 

## 🚀 Features

- **Fully Responsive**: Mobile-first approach, works seamlessly on phones, tablets, and desktops.
- **RTL Support**: Native Arabic reading direction with appropriate layout mirroring.
- **Modern UI/UX**: Clean design, smooth scrolling, CSS animations, and hover effects.
- **SEO Optimized**: Includes meta tags, Open Graph (OG) tags for social sharing, and semantic HTML structure.
- **Performance Focused**: Minimal dependencies (only Font Awesome for icons), optimized CSS/JS, native lazy loading for images, and debounce on scroll events.
- **Accessibility (a11y)**: ARIA labels, semantic roles, focus states, and support for "prefers-reduced-motion".

## 📁 Project Structure

```text
├── index.html           # Main HTML file (Production ready)
├── README.md            # Project documentation
└── assets/
    ├── css/
    │   └── style.css    # Custom CSS properties, layout, animations
    ├── js/
    │   └── script.js    # Vanilla JS for nav, animations, FAQ, form validation
    ├── images/          # Directory for your image assets
    └── manifest.json    # PWA web manifest file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic tags, accessibility attributes.
- **CSS3 / Vanilla CSS**: CSS Custom Properties (Variables), Flexbox, CSS Grid, Media Queries, CSS Transitions & Animations.
- **Vanilla JavaScript (ES6+)**: DOM manipulation, Intersection Observer API, Event Listeners without jQuery or complex frameworks.
- **Font Awesome 6**: Imported via CDN for scalable vector icons.
- **Google Fonts**: "Almarai" font family for modern Arabic typography.

## 🚀 Deployment Instructions (GitHub Pages)

This project is built with static files entirely and is ready to be hosted freely on GitHub Pages.

**Step 1: Initialize Git and Commit**
1. Open your terminal in the project directory.
2. Initialize repository: `git init`
3. Add files: `git add .`
4. Commit: `git commit -m "Initial commit of EJRAA website"`

**Step 2: Push to GitHub**
1. Go to your GitHub account and create a new repository (e.g., `ejraaco-website`).
2. Link your local repo to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ejraaco-website.git
   git branch -M main
   git push -u origin main
   ```

**Step 3: Enable GitHub Pages**
1. On your GitHub repository page, go to **Settings**.
2. On the left sidebar, click on **Pages**.
3. Under the **Build and deployment** section, select the `main` branch and `/ (root)` folder.
4. Click **Save**.
5. Wait a few minutes (GitHub will deploy the site). Your website will be live at:
   `https://YOUR_USERNAME.github.io/ejraaco-website/`

## 🎨 Customization Guide

- **Colors & Fonts**: Open `assets/css/style.css` and modify the `:root` variables at the top of the file to change theme colors or fonts globally.
- **Social Links**: Open `index.html` and search for "Social Links" to replace the dummy URLs (`href="#"`) with your actual social media handles.
- **Images**: Add your own hero image or logo to `assets/images/` and update the `src` attribute or CSS background URLs accordingly.
- **WhatsApp Number**: Search for `971503430798` in `index.html` to update the WhatsApp link and visible number.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
