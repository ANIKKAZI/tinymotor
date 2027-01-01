# TinyMotor - Premium Model Car Portfolio

A minimalist, white-themed portfolio website for TinyMotor, showcasing hand-detailed scale model cars with integrated video showcase capabilities.

## 🚀 Live Development Server

The site is running locally at `http://localhost:3000`

## 📁 Project Structure

```
tinymotor/
├── app/
│   ├── page.tsx                    # Home page (Hero + Featured Collection)
│   ├── layout.tsx                  # Root layout with Navigation & Footer
│   ├── globals.css                 # Global styles & design system utilities
│   ├── collection/
│   │   ├── page.tsx                # Collection grid with filtering/search
│   │   └── [id]/
│   │       └── page.tsx            # Individual car detail pages
│   ├── videos/
│   │   └── page.tsx                # Video gallery with YouTube embeds
│   ├── detailing/
│   │   └── page.tsx                # Before/after slider gallery
│   └── about/
│       └── page.tsx                # Brand story & information
├── components/
│   ├── Navigation.tsx              # Sticky header with logo & menus
│   ├── Hero.tsx                    # Hero section with featured image
│   ├── FeaturedCollection.tsx      # 3-column featured cars grid
│   └── Footer.tsx                  # Footer with links & socials
├── data/
│   └── cars.ts                     # Centralized car data (easy to update)
├── tailwind.config.ts              # Tailwind theme configuration
├── next.config.ts                  # Next.js config (image optimization)
└── package.json                    # Dependencies & scripts
```

## 🎨 Design System

### Color Palette
- **Background**: `#FFFFFF` (white)
- **Secondary Background**: `#F7F7F7` (light gray)
- **Primary Text**: `#171717` (dark gray/black)
- **Secondary Text**: `#737373` (medium gray)
- **Borders**: `#EAEAEA` (light gray)
- **Accent**: `#E53935` (red)

### Typography
- **Headings**: Manrope (geometric sans-serif) - bold weights for impact
- **Body**: Inter (clean sans-serif) - excellent readability

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 📄 Pages & Features

### Home (`/`)
- Sticky navigation with logo and links
- Hero section with premium car image
- Featured collection grid (3 featured cars)
- Call-to-action buttons
- Footer with social links

### Collection (`/collection`)
- Full grid of all 6 model cars
- **Filtering**: Search by name and manufacturer
- Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)
- Hover animations for car cards
- Click to view individual car details

### Car Details (`/collection/[id]`)
- Full-screen hero image
- Detailed specifications (scale, finish, details)
- Related cars section
- Back navigation
- Dynamic route generation

### Detailing (`/detailing`)
- **Before/After Sliders**: Interactive drag-to-compare (3 examples)
- 4-Step Process overview
- Professional comparison with macro photography

### Videos (`/videos`)
- Video gallery grid with 3 video cards
- YouTube iframe embeds
- Video duration badges
- Featured video section with full player
- Support for adding more videos easily

### About (`/about`)
- Brand story and philosophy
- Craft & process explanation
- Statistics (models, hand-finishing, scale, passion)
- Contact call-to-action with email link

## 🛠 Technical Stack

- **Framework**: Next.js 16.5.3 (Turbopack)
- **Styling**: Tailwind CSS v4
- **Components**: React (Server & Client Components)
- **Images**: Next.js Image optimization + Unsplash
- **Hosting Ready**: Vercel deployment compatible

## 📊 Data Structure

### Car Data (`data/cars.ts`)
Each car object includes:
```typescript
{
  id: string;              // Unique identifier
  name: string;            // Model name
  manufacturer: string;    // Brand name
  scale: string;           // Scale (e.g., 1:24)
  description: string;     // Short description
  image: string;           // Image URL
  featured: boolean;       // Show in featured section
  finish: string;          // Detailed paint/coating info
  details: string;         // Key details & accessories
}
```

**To add new cars**: Simply update `data/cars.ts` and they'll automatically appear in collection pages.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (npm or yarn)

### Installation
```bash
cd tinymotor
npm install
```

### Development
```bash
npm run dev
# Open http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

## 📸 Adding Your Own Content

### Images
1. Replace image URLs in `data/cars.ts` with your own photos
2. If using new image hosts, update `next.config.ts` images.remotePatterns
3. Example: 
   ```typescript
   {
     protocol: "https",
     hostname: "your-domain.com",
   }
   ```

### Videos
1. Update video URLs in `app/videos/page.tsx`
2. Replace YouTube embed IDs with your own video IDs
3. Update video titles, descriptions, and durations
4. Thumbnail URLs can reference your server or external CDN

### Detailing Before/After
1. Update image URLs in `app/detailing/page.tsx`
2. The interactive slider is ready for your detailing gallery

## 🎯 Future Enhancements

- [ ] Dark mode toggle (structure already supports CSS variables)
- [ ] E-commerce integration (ready for future shop)
- [ ] Contact form backend
- [ ] Blog/articles section
- [ ] Advanced search filters
- [ ] Image gallery with lightbox

## 📱 Responsive Design

All pages are fully responsive:
- Mobile-first approach
- Touch-friendly interactive elements
- Optimized images for all screen sizes
- Proper spacing and readability across devices

## 🔧 Customization

### Update Brand Name
Search and replace "TinyMotor" across files

### Change Colors
1. Update `tailwind.config.ts` color values
2. Update accent color in `app/globals.css`
3. All components will automatically reflect changes

### Modify Navigation
Edit `components/Navigation.tsx` to add/remove links

### Update Footer
Edit `components/Footer.tsx` for social links and copyright

## 📝 Notes

- All external images are optimized via Next.js Image component
- Uses Unsplash royalty-free photos as placeholders
- Production-ready structure for easy content updates
- Zero unnecessary dependencies - clean and performant

## 🚀 Deployment

Ready for Vercel deployment:
```bash
vercel deploy
```

Environment variables: None required for MVP

---

**TinyMotor** - Where automotive precision meets miniature perfection.
