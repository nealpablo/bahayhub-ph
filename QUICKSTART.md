# 🏠 BahayHub PH - Quick Start Guide

Welcome to BahayHub PH! This guide will get you up and running in minutes.

## ⚡ First Steps

### 1. Install Dependencies
```bash
npm install
```
This installs all required packages from package.json.

### 2. Start Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:3000`

### 3. Open in Browser
Navigate to `http://localhost:3000` to see your site running!

## 🗂️ What's Included

✅ **Pages Created:**
- Home (/) - Hero, featured properties, categories, locations, testimonials
- Properties (/properties) - Advanced search, filtering, pagination
- Property Details (/properties/[id]) - Gallery, calculator, agent info
- Favorites (/favorites) - Saved properties
- About (/about) - Company info
- Contact (/contact) - Contact form and business hours
- Agents (/agents) - Real estate agents directory
- 404 - Error page

✅ **Components Created:**
- Header with dark mode & favorites
- Footer with links
- Hero section with search
- Property cards
- Featured properties
- Why choose section
- Property categories
- Top locations
- Testimonials

✅ **Features Implemented:**
- 24 Philippine properties with full data
- Favorites system (localStorage)
- Dark mode toggle
- Responsive mobile design
- Advanced search & filtering
- Mortgage calculator
- Image galleries
- Pagination
- Smooth animations

✅ **Configuration Files:**
- package.json - Dependencies
- tsconfig.json - TypeScript config
- tailwind.config.ts - Theme colors
- next.config.js - Next.js config
- postcss.config.js - CSS processing

## 📝 File Structure

```
project root/
├── app/                  → Pages and routing
├── components/          → Reusable components
├── data/               → Mock property data
├── lib/                → Utilities
├── styles/             → Global CSS
├── public/             → Static assets
├── package.json        → Dependencies
└── README.md           → Full documentation
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#0F172A',    // Change this
  accent: '#D4AF37',     // Or this
}
```

### Add Properties
Edit `data/properties.ts`:
```typescript
export const properties: Property[] = [
  // Add new properties here
]
```

### Update Company Info
- Footer: `components/Footer.tsx`
- Header: `components/Header.tsx`
- Contact: `app/contact/page.tsx`

## 🚀 Deployment

### Deploy to Vercel (Easiest)
1. Push code to GitHub
2. Go to vercel.com
3. Click "New Project" and import your repo
4. Click "Deploy"
5. Your site is live! 🎉

### Deploy to GitHub Pages
1. Update `next.config.js` with:
   ```javascript
   output: 'export',
   basePath: '/bahayhub-ph',
   ```
2. Run `npm run build`
3. Commit and push
4. Enable GitHub Pages in repo settings

## 🔧 Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check code quality
```

## 🌙 Testing Features

### Test Dark Mode
1. Click sun/moon icon in header
2. Check that colors change
3. Refresh - preference should persist

### Test Favorites
1. Click heart on any property
2. See count update in header
3. Visit /favorites to see list

### Test Search
1. Use search bar on home hero
2. Try filters on /properties
3. Check pagination

### Test Responsive
1. Open DevTools (F12)
2. Click "Toggle device toolbar"
3. Test on mobile sizes

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Styles not working?**
- Clear browser cache
- Check Tailwind config
- Verify CSS file is imported

**Images not loading?**
- Check internet connection
- Unsplash URLs might be down
- Try adding image locally

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Framer Motion](https://www.framer.com/motion)

## 🎯 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Open http://localhost:3000
4. ✅ Explore the site
5. ✅ Customize colors/content
6. ✅ Deploy to Vercel or GitHub Pages

## 💡 Tips

- Use browser DevTools to inspect components
- Check Console for any errors
- Test all pages to verify everything works
- Use the GitHub Pages guide in README for deployment

---

**You're all set! Enjoy building with BahayHub PH! 🏠✨**
