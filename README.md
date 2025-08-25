# SaaSify - Modern SaaS Website Template

SaaSify is a modern, responsive website template designed for SaaS (Software as a Service) companies. It features a clean, professional design with a focus on user experience and conversion optimization.

## Features

- **Modern Design**: Gradient color scheme, glassmorphism, and subtle animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Mode**: Toggle between light and dark themes
- **Multiple Pages**: Homepage, Features, Pricing, About, Contact, Login, Signup
- **Component-Based**: Modular CSS and JavaScript for easy customization
- **Optimized for Conversion**: Clear CTAs and user-friendly navigation

## Pages

1. **Homepage**: Main landing page with hero section, features, testimonials, and pricing
2. **Features**: Detailed overview of product features with tabs and sections
3. **Pricing**: Pricing plans with toggle between monthly and yearly billing
4. **About**: Company story, values, team, and timeline
5. **Contact**: Contact form and company information
6. **Login**: User login page
7. **Signup**: New user registration page
8. **404**: Custom error page

## Tech Stack

- HTML5
- CSS3 (Custom properties, Flexbox, Grid)
- JavaScript (Vanilla)
- No external dependencies or frameworks required

## Getting Started

### Prerequisites

- Node.js (for the local development server)

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory
3. Run the local development server:

```bash
node server.js
```

4. Open your browser and navigate to `http://localhost:3000`

## Customization

### Colors

The color scheme can be easily customized by modifying the CSS variables in `css/base.css`:

```css
:root {
  /* Color Palette */
  --primary-indigo: #4f46e5;
  --primary-violet: #7c3aed;
  --primary-blue: #2563eb;
  --accent-teal: #06b6d4;
  --accent-lime: #84cc16;
  /* ... other variables ... */
}
```

### Fonts

The template uses Google Fonts (Poppins for headings and Inter for body text). You can change these by:

1. Updating the font imports in the HTML files
2. Modifying the font variables in `css/base.css`:

```css
:root {
  /* Typography */
  --font-headline: 'Poppins', sans-serif;
  --font-body: 'Inter', sans-serif;
  /* ... other variables ... */
}
```

### Components

Each component has its own CSS file in the `components` directory, making it easy to modify specific parts of the website without affecting others.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This template is free to use for both personal and commercial projects.

## Credits

- Placeholder images from [Unsplash](https://unsplash.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Avatar images from [RandomUser](https://randomuser.me/)