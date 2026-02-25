# Somnath S - Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, and Tailwind CSS. Features a clean design, dark mode support, and smooth animations.

## Features

- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Dark/Light Mode**: Toggle between dark and light themes with preferences saved locally
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **SEO Optimized**: Proper meta tags and semantic HTML for better search engine visibility
- **Performance Optimized**: Fast loading times with code splitting and asset optimization
- **Accessible**: Built with accessibility best practices

## Sections

1. **Hero Section**: Introduction with social links and resume download
2. **About Me**: Personal introduction and contact information
3. **Education**: Academic background and achievements
4. **Experience**: Professional work experience
5. **Projects**: Portfolio of completed projects with technology tags
6. **Skills**: Technical and soft skills categorized
7. **Achievements**: Notable accomplishments and awards
8. **Contact**: Contact form and direct contact information
9. **Footer**: Quick links and social media connections

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation bar with dark mode toggle
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Education.tsx       # Education section
│   ├── Experience.tsx      # Experience section
│   ├── Projects.tsx        # Projects section
│   ├── Skills.tsx          # Skills section
│   ├── Achievements.tsx    # Achievements section
│   ├── Contact.tsx         # Contact form section
│   └── Footer.tsx          # Footer section
├── contexts/
│   └── ThemeContext.tsx    # Dark mode context provider
├── App.tsx                 # Main app component
├── main.tsx               # App entry point
└── index.css              # Global styles
```

## Customization

### Update Personal Information

Edit the content in the respective component files:
- `src/components/Hero.tsx` - Name, title, links
- `src/components/About.tsx` - About text and contact info
- `src/components/Education.tsx` - Education details
- `src/components/Experience.tsx` - Work experience
- `src/components/Projects.tsx` - Project details
- `src/components/Skills.tsx` - Skills and expertise
- `src/components/Achievements.tsx` - Achievements

### Change Color Scheme

The project uses Tailwind CSS with a blue to cyan gradient scheme. To change colors, update the gradient classes in the components:

Current: `from-blue-600 to-cyan-500`
Replace with your preferred gradient colors throughout the components.

### Add More Projects

In `src/components/Projects.tsx`, add new objects to the `projects` array:

```typescript
{
  title: 'Project Name',
  date: 'Month Year',
  description: 'Project description',
  technologies: ['Tech1', 'Tech2', 'Tech3'],
  gradient: 'from-blue-600 to-cyan-500',
}
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Netlify
- Vercel
- GitHub Pages

## Performance

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Fully responsive and accessible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

**Somnath S**
- Email: somnath.it2677@gmail.com
- Phone: +91-8122089477
- GitHub: [venkaat2508](https://github.com/venkaat2508)
- LinkedIn: [Somnath S](https://www.linkedin.com/in/somnath-s-203746357)
