# BahayHub PH Development Guide

This is a modern real estate website portfolio project built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Project Overview

**BahayHub PH** is a hypothetical full-stack real estate platform showcasing properties across the Philippines. It features:

- 24+ demo properties with realistic Philippine real estate data
- Advanced property search and filtering
- Favorites system with localStorage
- Dark mode support
- Responsive mobile-first design
- Smooth animations and modern UI
- Mortgage calculator
- Professional property showcase

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Mock Data** (no database required)

## Project Structure

```
app/                    # Next.js pages and layouts
├── layout.tsx         # Root layout
├── page.tsx           # Home page
├── properties/        # Property pages
├── favorites/         # Favorites page
├── about/            # About page
├── contact/          # Contact page
├── agents/           # Agents page
└── not-found.tsx     # 404 page

components/           # React components
├── Header.tsx
├── Footer.tsx
├── HeroSection.tsx
├── PropertyCard.tsx
└── ...sections

data/
└── properties.ts     # 24 demo properties

lib/
└── utils.ts          # Utility functions

styles/
└── globals.css       # Global styles
```

## Key Features to Know

### 1. Property Data (`data/properties.ts`)
- 24 demo properties with realistic Philippine data
- Properties across all major islands
- Includes price, location, amenities, agent info, and images

### 2. Favorites System
- Uses localStorage to persist favorites
- Heart icon to add/remove from favorites
- Favorites count shown in header
- Dedicated favorites page

### 3. Search & Filtering
- Filter by location, property type, price range
- Sort by newest, price (ascending/descending)
- Real-time filtering with pagination
- Clear all filters button

### 4. Dark Mode
- Toggle in header
- Saves preference to localStorage
- Smooth transitions
- Works across entire site

### 5. Property Details
- Image gallery with carousel
- Mortgage calculator
- Agent contact information
- Amenities list
- Related properties suggestions
- Schedule viewing form

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Customization Tips

### Adding a New Property
1. Open `data/properties.ts`
2. Add new property object to the array
3. Follow the existing Property interface structure

### Changing Colors
1. Edit `tailwind.config.ts`
2. Update color values in the extend section
3. Colors used: primary, secondary, accent, background, text

### Adding New Pages
1. Create new folder in `app/` directory
2. Create `page.tsx` file
3. Use existing pages as templates
4. Next.js will automatically route it

### Modifying Components
1. Components are in `components/` directory
2. Most use Framer Motion for animations
3. All styled with Tailwind CSS
4. Follow existing patterns for consistency

## Deployment Options

### Vercel (Recommended)
1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically
4. Custom domain support

### GitHub Pages
1. Update next.config.js with `output: 'export'`
2. Run `npm run build`
3. Push to GitHub
4. Enable GitHub Pages in repository settings

### Other Platforms
- Netlify: Drag and drop or connect Git repo
- AWS Amplify: Connect GitHub repository
- Self-hosted: Build and deploy to your server

## Important Files

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS theme
- `next.config.js` - Next.js configuration
- `app/layout.tsx` - Root layout and metadata

## Common Tasks

### View Properties
- Home page shows featured properties
- `/properties` page lists all with filtering
- Each property has detail page at `/properties/[id]`

### Test Dark Mode
- Click sun/moon icon in header
- Check localStorage in browser DevTools
- Preference persists across sessions

### Test Favorites
- Click heart icon on any property
- View favorites at `/favorites` page
- Count shown in header next to heart icon

### Test Search
- Use search bar on home page hero
- Try filters on properties listing page
- Try different sort options

### Test Mobile
- Use browser DevTools responsive mode
- Header becomes slide-out menu on mobile
- All elements are touch-friendly

## Performance Tips

1. **Images**: Using Next/Image for optimization
2. **Animations**: Framer Motion handles smooth animations
3. **Code Splitting**: Next.js handles automatic code splitting
4. **CSS**: Tailwind CSS with PurgeCSS removes unused styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version`

### Styling Issues
- Clear Tailwind cache in browser DevTools
- Check for conflicting CSS classes
- Verify Tailwind config is correct

### Dark Mode Not Working
- Check localStorage for 'theme' key
- Verify `dark` class on html element
- Clear browser cache

### Images Not Loading
- Check Unsplash URLs are accessible
- Verify image paths in property data
- Check Next.js image configuration

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion)
- [Lucide React Icons](https://lucide.dev)

## Notes

- This is a portfolio/demonstration project
- Not a production real estate platform
- Perfect for showcasing web development skills
- Can be extended with real backend and database
- All data is mock/demo data
- No user authentication required

Happy coding! 🚀
