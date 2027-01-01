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
- Git installed
- GitHub account with repository access
- Vercel account (optional, for production deployment)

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

---

## 📤 Deployment Guide

### Step 1: Commit Changes to Git

#### Prerequisites
- Git is configured with your name and email:
```bash
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

#### Commit Your Changes
```bash
# Navigate to project directory
cd c:\Projects\Rematch_Drive\rematch-drive

# Check git status
git status

# Stage all changes
git add .

# Commit with a descriptive message
git commit -m "Your commit message describing the changes"
# Example: git commit -m "Update logo styling and fix colors"

# View commit history
git log --oneline
```

#### Push to GitHub
```bash
# Push changes to main branch
git push origin main

# Verify push was successful
git log --oneline -5
```

**Pro Tips:**
- Always write clear, descriptive commit messages
- Use present tense: "Add feature" not "Added feature"
- Push regularly to avoid losing work
- Check GitHub repo to confirm changes are there

---

### Step 2: Deploy to Vercel

#### Option A: Automatic Deployment (Recommended)

Once you push to GitHub, Vercel automatically deploys:

1. **GitHub Repository Connected**
   - Vercel automatically detects pushes to your repository
   - No additional action needed

2. **Monitor Deployment**
   - Visit: `https://vercel.com/dashboard`
   - Click your project name
   - Watch the build progress
   - Deployment typically completes in 1-2 minutes

3. **Access Your Site**
   - Production URL: `https://rematch-drive.vercel.app/`
   - Changes are live once the build completes

#### Option B: Manual Deployment via CLI

If you prefer command-line deployment:

1. **Install Vercel CLI** (first time only):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
# Follow prompts to authenticate with GitHub
```

3. **Deploy Your Project**:
```bash
# Navigate to project directory
cd c:\Projects\Rematch_Drive\rematch-drive

# Deploy to production
vercel --prod

# Or for preview deployment (testing)
vercel
```

4. **Verify Deployment**:
```bash
# Check deployment status
vercel list
```

---

### Typical Git + Vercel Workflow

```bash
# 1. Make changes to your code
# (Edit files as needed)

# 2. Check what changed
git status

# 3. Stage changes
git add .

# 4. Commit changes
git commit -m "Describe your changes here"

# 5. Push to GitHub
git push origin main

# 6. Vercel automatically deploys!
# (Check https://rematch-drive.vercel.app/ in ~1-2 minutes)
```

---

### Troubleshooting Deployments

**Issue: Changes not showing on live site**
- Solution 1: Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Solution 2: Clear browser cache
- Solution 3: Check Vercel deployment status at https://vercel.com/dashboard
- Solution 4: Wait 2-3 minutes for build to complete

**Issue: Build failed on Vercel**
- Check build logs: Vercel Dashboard > Project > Deployments > failed build > View logs
- Common causes: Missing dependencies, syntax errors, environment variables
- Fix issue locally, commit, and push again

**Issue: Git push rejected**
- Ensure you have the latest changes: `git pull origin main`
- Resolve any merge conflicts if needed
- Try pushing again: `git push origin main`

**Issue: Can't connect GitHub to Vercel**
- Authorize Vercel: GitHub Settings > Applications > Vercel
- Reconnect repository: Vercel Dashboard > Import Project

---

### Environment Variables (if needed in future)

1. **Add to Local `.env.local`**:
```bash
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgresql://...
```

2. **Add to Vercel Dashboard**:
   - Project Settings > Environment Variables
   - Add same variables
   - Redeploy for changes to take effect

---

### Rollback to Previous Version

If you need to revert to a previous deployment:

```bash
# View commit history
git log --oneline

# Revert to specific commit
git revert <commit-hash>

# Or reset to previous state
git reset --hard <commit-hash>

# Push the revert
git push origin main

# Vercel will automatically redeploy
```

---

### Monitoring & Logs

**Check Deployment Status**:
- Vercel Dashboard: https://vercel.com/dashboard
- Real-time build logs
- Performance metrics
- Error tracking

**View Git History**:
```bash
# See last 10 commits
git log --oneline -10

# See specific file history
git log --oneline -- filename.tsx

# See detailed changes
git show <commit-hash>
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
