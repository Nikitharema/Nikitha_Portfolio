# Nikitha Sai Rema Kottapalli - Portfolio Website

A modern, interactive, and responsive portfolio website showcasing projects, certifications, education, and skills.

## Features

- ✨ Modern, clean design with light blue gradient theme
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations and transitions
- 🔍 Project filtering by technology
- 📋 Interactive project modals
- 🎓 Education timeline
- 🏆 Certifications with direct links
- ⚡ Fast loading and SEO-friendly

## Technologies Used

- HTML5
- CSS3 (with animations and gradients)
- JavaScript (Vanilla JS)
- Font Awesome Icons
- Google Fonts (Poppins)

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process required.

### Deployment

#### GitHub Pages

1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select the main branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

#### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to project directory
3. Run: `vercel`
4. Follow the prompts

#### Netlify

1. Drag and drop the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site will be live instantly!

## File Structure

```
portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Interactivity and functionality
└── README.md       # This file
```

## Customization

### Update Resume Link

In `index.html`, update the resume download button:
```html
<a href="YOUR_RESUME_LINK" class="btn btn-primary" download>
```

### Add/Remove Projects

Edit the `projects` array in `script.js`:
```javascript
const projects = [
    {
        title: "Your Project",
        description: "Description here",
        tech: ["Tech1", "Tech2"],
        techFilter: ["tech1"],
        role: "Your role",
        link: "project-link"
    }
];
```

### Add/Remove Certifications

Edit the `certifications` array in `script.js`:
```javascript
const certifications = [
    {
        name: "Certification Name",
        platform: "Platform Name",
        link: "certificate-link"
    }
];
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

## Contact

- Email: nikitharema@gmail.com
- GitHub: [@Nikitharema](https://github.com/Nikitharema)
- LinkedIn: [Nikitha Sai Rema Kottapalli](https://linkedin.com/in/nikitha-sai-rema-kottapalli-2020a8250)

---

Made with ❤️ by Nikitha Sai Rema Kottapalli

