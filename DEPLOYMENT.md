# Deployment Guide

This portfolio website can be deployed to various platforms. Below are instructions for the most popular options.

## Netlify Deployment

### Option 1: Deploy via Netlify CLI

1. Install Netlify CLI globally:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy to Netlify:
```bash
netlify deploy --prod
```

### Option 2: Deploy via Netlify Dashboard

1. Build the project:
```bash
npm run build
```

2. Go to [Netlify](https://www.netlify.com/)
3. Drag and drop the `dist` folder to deploy

### Option 3: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [Netlify](https://www.netlify.com/)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

## Vercel Deployment

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Option 2: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click "New Project"
4. Import your GitHub repository
5. Configure project:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

## GitHub Pages Deployment

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add the following to your `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/your-repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Add base path in `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
});
```

4. Deploy:
```bash
npm run deploy
```

## Environment Variables

This project does not require any environment variables for basic deployment.

## Custom Domain

After deploying to Netlify or Vercel, you can easily add a custom domain:

1. Go to your project settings
2. Navigate to Domain settings
3. Add your custom domain
4. Follow the DNS configuration instructions

## Build Optimization

The project is already optimized for production with:
- Code splitting
- CSS minification
- Asset optimization
- Tree shaking

## Performance Tips

- Enable compression on your hosting platform
- Configure proper cache headers
- Use a CDN for static assets
- Enable HTTPS (automatic on Netlify/Vercel)

## Troubleshooting

If you encounter build issues:

1. Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

2. Clear build cache:
```bash
rm -rf dist
npm run build
```

3. Check Node.js version (recommended: v18 or higher)
```bash
node --version
```
