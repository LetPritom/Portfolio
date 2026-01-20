# Pritom Roy Portfolio - Shadcn UI Version

A modern, responsive portfolio website built with React.js, Shadcn UI, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional design with smooth animations using Framer Motion
- **Shadcn UI Components**: Beautiful, accessible components built on Radix UI
- **Dark/Light Mode**: Toggle between dark and light themes with proper CSS variables
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth scrolling navigation and hover effects
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessible**: Built with accessibility in mind using Radix UI primitives

## Tech Stack

- **React.js 18** - Modern React with hooks and functional components
- **Shadcn UI** - Beautiful and accessible component library
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Low-level UI primitives for accessibility
- **Framer Motion** - Production-ready motion library for React
- **Lucide React** - Beautiful & consistent icon toolkit
- **Context API** - State management for theme switching

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pritom-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Shadcn UI components
│   │   ├── button.jsx     # Button component
│   │   ├── card.jsx       # Card components
│   │   ├── input.jsx      # Input component
│   │   ├── textarea.jsx   # Textarea component
│   │   ├── label.jsx      # Label component
│   │   └── badge.jsx      # Badge component
│   ├── Navbar.js          # Navigation component
│   ├── Hero.js            # Hero section with animations
│   ├── About.js           # About section
│   ├── Skills.js          # Skills section with icons
│   ├── Projects.js        # Projects showcase
│   ├── Contact.js         # Contact form
│   └── Footer.js          # Footer component
├── contexts/
│   └── ThemeContext.js    # Theme management context
├── lib/
│   └── utils.js           # Utility functions (cn helper)
├── App.js                 # Main app component
├── index.js               # Entry point
└── index.css              # Global styles with CSS variables
```

## Shadcn UI Components Used

- **Button** - Various button variants and sizes
- **Card** - Content containers with headers and footers
- **Input** - Form input fields
- **Textarea** - Multi-line text input
- **Label** - Accessible form labels
- **Badge** - Small status indicators

## Customization

### Adding New Shadcn UI Components

To add new Shadcn UI components:

1. Create the component file in `src/components/ui/`
2. Follow the Shadcn UI patterns for styling and accessibility
3. Import and use in your components

### Personal Information
Update the personal information in the components:
- Hero section: `src/components/Hero.js`
- About section: `src/components/About.js`
- Contact section: `src/components/Contact.js`

### Projects
Add or modify projects in `src/components/Projects.js`

### Skills
Update the skills array in `src/components/Skills.js`

### Theme Customization
The project uses CSS variables for theming. Customize colors in:
- `src/index.css` - CSS variables for light/dark themes
- `tailwind.config.js` - Tailwind configuration
- `public/index.html` - Root CSS variables

## Animations

The portfolio includes smooth animations using Framer Motion:
- **Page transitions** - Smooth entry animations
- **Scroll animations** - Elements animate as they come into view
- **Hover effects** - Interactive hover states
- **Stagger animations** - Sequential animations for lists

## Accessibility Features

- **Keyboard Navigation** - Full keyboard support
- **Screen Reader Support** - Proper ARIA labels and semantic HTML
- **Focus Management** - Visible focus indicators
- **Color Contrast** - WCAG compliant color combinations
- **Responsive Design** - Works on all screen sizes

## Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect your GitHub repository to Netlify for automatic deployments

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## Performance Optimizations

- **Code Splitting** - Automatic code splitting with React
- **Image Optimization** - Optimized images with proper loading
- **CSS Variables** - Efficient theme switching
- **Minimal Bundle** - Only necessary dependencies included

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Pritom Roy - pritom.roy@example.com

Project Link: [https://github.com/pritom/portfolio](https://github.com/pritom/portfolio)