# FRD Portfolio Website

## Overview
A modern, responsive portfolio website built with React and Vite. Features a professional business landing page design with smooth animations, interactive components, and a polished user experience.

## Tech Stack
- **Frontend**: React 18.3.1
- **Build Tool**: Vite 6
- **Icons**: Lucide React
- **Styling**: Custom CSS with CSS variables, gradients, and animations

## Project Structure
```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky navigation with mobile menu
│   │   ├── Hero.jsx         # Hero section with stats and floating cards
│   │   ├── About.jsx        # Company info and values
│   │   ├── Services.jsx     # Service offerings grid
│   │   ├── Portfolio.jsx    # Filterable project showcase
│   │   ├── Stats.jsx        # Animated statistics section
│   │   ├── Testimonials.jsx # Client review carousel
│   │   ├── Contact.jsx      # Contact form and info
│   │   ├── Footer.jsx       # Site footer with links
│   │   └── ScrollToTop.jsx  # Scroll to top button
│   ├── App.jsx              # Main app component with loading screen
│   ├── App.css              # Component-specific styles
│   ├── index.css            # Global styles and CSS variables
│   └── main.jsx             # Entry point
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies and scripts
```

## Development
- Run `npm run dev` to start the development server on port 5000
- Run `npm run build` to create a production build in the `dist` folder

## Deployment
Configured for static deployment. The build outputs to the `dist` directory.

## Features
- Responsive design for all screen sizes
- Smooth scroll navigation
- Animated loading screen
- Interactive hover effects
- Filterable portfolio gallery
- Contact form
- Mobile-friendly navigation
