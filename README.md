# BahayHub PH - Modern Real Estate Platform

A premium, full-stack real estate website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Discover and explore properties across the Philippines with modern design and seamless user experience.

![BahayHub PH](https://images.unsplash.com/photo-1512917774080-9264f475eabf?w=1200&h=600&fit=crop)

## 🚀 Features

### Core Features
- **Property Listings**: Browse 24+ premium Philippine properties
- **Advanced Search & Filtering**: Filter by location, type, price, and status
- **Dynamic Property Details**: View comprehensive information with gallery and details
- **Favorites System**: Save favorite properties using localStorage
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Perfect on mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion animations throughout

### Page Features
- **Home Page**: Hero section, featured properties, categories, top locations, testimonials
- **Properties Page**: Advanced filtering, sorting, pagination
- **Property Details**: Gallery, amenities, mortgage calculator, agent info
- **Favorites Page**: View all saved properties
- **About Page**: Company information and values
- **Contact Page**: Contact form and business information
- **Agents Page**: Browse real estate agents
- **404 Page**: Custom error page

### Advanced Features
- **Mortgage Calculator**: Interactive calculator for loan estimates
- **Property Gallery**: Image carousel with thumbnail navigation
- **Sorting Options**: Sort by newest, oldest, price low-to-high, price high-to-low
- **Pagination**: Navigate through properties with pagination controls
- **Phone Number Search**: Search properties by agent phone
- **Mobile Navigation**: Slide-out menu for mobile devices
- **Search Bar**: Quick search across multiple property parameters

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Shadcn/UI** - Component library
- **Lucide React** - Icon library
- **Next/Image** - Optimized image component

### Backend
- **Mock Data** - JSON data stored in `/data/properties.ts`
- **localStorage** - Client-side storage for favorites
- **No Database** - Static data for demo purposes

## 📋 Project Structure

```
bahayhub-ph/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── properties/
│   │   ├── page.tsx            # Properties listing
│   │   └── [id]/page.tsx       # Property details
│   ├── favorites/page.tsx       # Favorites page
│   ├── about/page.tsx           # About page
│   ├── contact/page.tsx         # Contact page
│   ├── agents/page.tsx          # Agents page
│   └── not-found.tsx            # 404 page
├── components/                   # React components
│   ├── Header.tsx               # Navigation header
│   ├── Footer.tsx               # Footer
│   ├── HeroSection.tsx          # Hero section
│   ├── PropertyCard.tsx         # Property card component
│   ├── FeaturedProperties.tsx   # Featured properties section
│   ├── WhyChoose.tsx            # Why choose section
│   ├── PropertyCategories.tsx   # Property categories
│   ├── TopLocations.tsx         # Top locations section
│   └── Testimonials.tsx         # Testimonials section
├── data/
│   └── properties.ts            # Mock property data (24 properties)
├── lib/
│   └── utils.ts                 # Utility functions
├── styles/
│   └── globals.css              # Global styles
├── public/                       # Static files
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.ts           # Tailwind configuration
├── next.config.js               # Next.js configuration
└── README.md                    # Project documentation
```

## 🎨 Design System

### Color Palette
- **Primary**: `#0F172A` (Dark Navy)
- **Secondary**: `#1E293B` (Slate)
- **Accent**: `#D4AF37` (Gold)
- **Background**: `#F8FAFC` (Light Gray)
- **Text**: `#111827` (Dark)

### Typography
- **Headings**: Poppins (400-900 weights)
- **Body**: Inter (300-900 weights)

### Spacing
- Consistent padding and margins using Tailwind scale
- Container max-width: 1280px

## 📱 Responsive Breakpoints
- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px and above

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bahayhub-ph.git
   cd bahayhub-ph
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:3000`

## 📦 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reload

### Build
```bash
npm run build
```
Creates an optimized production build

### Production
```bash
npm start
```
Runs the production server

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality

## 🌐 Deployment

### GitHub Pages Deployment

1. **Update next.config.js**
   ```javascript
   const nextConfig = {
     output: 'export',
     basePath: '/bahayhub-ph',
     // ... rest of config
   }
   ```

2. **Build for export**
   ```bash
   npm run build
   ```

3. **Deploy to GitHub**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

### Vercel Deployment (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** Your site will be live at `https://your-project.vercel.app`

### Custom Domain
1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain
3. Update DNS records at your domain registrar
4. Wait for DNS propagation (up to 24 hours)

## 📊 Property Data

The project includes 24 demo properties with:
- **24 Properties** across different categories
- **Property Types**: Condominiums, Houses, Villas, Commercial, Farms, Lots
- **Locations**: BGC, Makati, Quezon City, Cebu, Davao, Tagaytay, Pampanga, Palawan, and more
- **Realistic Details**: Prices in PHP, area measurements, amenities, agent info
- **Professional Images**: Unsplash real estate images

### Property Fields
- ID and Title
- Price (PHP)
- Location and Full Address
- Bedrooms, Bathrooms
- Floor Area and Lot Area
- Description and Amenities
- Featured Image and Gallery
- Property Type and Status
- Agent Information
- Coordinates and Year Built
- Tags

## 🎯 Key Features Explained

### Favorites System
- Click the heart icon on any property to save to favorites
- Favorites stored in localStorage
- Persist across browser sessions
- Favorite count displayed in header

### Search & Filter
- Filter by location, property type, status
- Set price range (min/max)
- Real-time filtering
- Clear filters button

### Dark Mode
- Toggle in header
- Theme preference saved to localStorage
- Persistent across sessions
- Smooth transitions

### Mortgage Calculator
- Interactive loan calculator
- Adjustable loan term (5-30 years)
- Approximate monthly payment display
- Total payment calculation

### Image Gallery
- Hero section with search bar
- Property details gallery
- Image carousel navigation
- Thumbnail previews

## 🔧 Customization

### Add More Properties
Edit `data/properties.ts` and add new property objects following the existing structure.

### Change Colors
Update color values in `tailwind.config.ts`:
```typescript
colors: {
  primary: '#0F172A',
  secondary: '#1E293B',
  accent: '#D4AF37',
  background: '#F8FAFC',
  text: '#111827',
}
```

### Modify Content
- Update text in component files
- Add new sections by creating new components
- Customize home page layout in `app/page.tsx`

### Add Animations
Use Framer Motion in components:
```typescript
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 📸 Screenshots

### Home Page
- Hero section with search functionality
- Featured properties showcase
- Why choose section
- Property categories
- Top locations
- Testimonials

### Properties Listing
- Advanced filtering sidebar
- Property grid with pagination
- Sorting options
- Responsive layout

### Property Details
- Large image gallery
- Property information
- Amenities list
- Mortgage calculator
- Agent information
- Related properties

### Mobile Experience
- Responsive design
- Mobile navigation menu
- Touch-friendly buttons
- Optimized images

## 🔐 Security Notes

- No actual backend API calls
- No user authentication
- No database connections
- All data is static and mock
- Safe for educational and portfolio purposes

## 📄 License

This is a hypothetical portfolio project for educational purposes. Use for learning and demonstration only.

## 🙋 Support

For questions or issues:
1. Check the documentation
2. Review component code
3. Inspect browser console for errors
4. Verify all dependencies are installed

## 🌟 Credits

### Design Inspiration
- Modern real estate platforms
- Luxury property websites
- Philippine real estate market

### Assets
- Images: [Unsplash](https://unsplash.com)
- Icons: [Lucide React](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com)
- UI Components: [Shadcn/UI](https://ui.shadcn.com)

### Built With
- [Next.js 14](https://nextjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)

## 📝 Notes

- This is a hypothetical project for portfolio demonstration
- Not intended as a production real estate platform
- Perfect for showcasing web development skills
- Can be extended with real backend and database
- Suitable for job interviews and portfolio websites

---

**Built with ❤️ for Philippine Real Estate Enthusiasts**

Happy exploring! 🏠✨
