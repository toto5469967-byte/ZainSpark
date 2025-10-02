# Design Guidelines: Zain Kuwait Marketing Blog

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern telecom and tech retail sites like Apple, Samsung, and regional telecom leaders. The design should reflect Zain's premium positioning while maintaining accessibility for Arabic-speaking audiences.

## Core Design Principles
1. **Brand-First**: Zain's purple and green identity drives all visual decisions
2. **Content Showcase**: Each product/service gets hero treatment
3. **Arabic Excellence**: RTL layout with proper Arabic typography
4. **Conversion-Focused**: Clear CTAs and Google Ads optimization

---

## Color Palette

### Light Mode
- **Primary Purple**: 270 75% 45% (Zain signature purple)
- **Accent Green**: 150 65% 40% (Zain secondary)
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (white cards)
- **Text Primary**: 240 10% 15% (near black)
- **Text Secondary**: 240 5% 40% (gray)

### Dark Mode
- **Primary Purple**: 270 70% 60% (lighter purple)
- **Accent Green**: 150 60% 50% (brighter green)
- **Background**: 240 8% 10% (dark navy)
- **Surface**: 240 6% 14% (card backgrounds)
- **Text Primary**: 0 0% 95% (off white)
- **Text Secondary**: 240 5% 65% (light gray)

### Supporting Colors
- **Warning**: 38 92% 50% (orange for limited offers)
- **Success**: 150 65% 40% (matches accent green)
- **Gradient Overlays**: Purple to green gradients for hero sections

---

## Typography

### Font Families
- **Primary Arabic**: 'Tajawal', 'Cairo', sans-serif (via Google Fonts)
- **Secondary English**: 'Inter', 'Roboto', sans-serif
- **Display**: 'Almarai', bold weights for headlines

### Type Scale
- **Hero**: text-5xl to text-7xl, font-bold (48-72px)
- **H1**: text-4xl, font-bold (36px)
- **H2**: text-3xl, font-semibold (30px)
- **H3**: text-2xl, font-semibold (24px)
- **Body**: text-base to text-lg (16-18px)
- **Caption**: text-sm (14px)

---

## Layout System

### Spacing Primitives
Consistent use of Tailwind units: **4, 6, 8, 12, 16, 20, 24**
- Small gaps: space-y-4, gap-4
- Medium sections: py-12, px-6
- Large sections: py-20, px-8
- Container max-width: max-w-7xl

### Grid Structure
- **Blog Grid**: 3 columns desktop (lg:grid-cols-3), 2 tablet (md:grid-cols-2), 1 mobile
- **Featured Products**: 2-4 columns with responsive breakpoints
- **Content Width**: max-w-4xl for article content, max-w-prose for text

---

## Component Library

### Navigation
- Fixed Arabic RTL navbar with Zain logo (right side)
- Categories dropdown: الأجهزة، الباقات، الترفيه، العروض
- Search icon and language toggle
- Gradient underline on active items

### Hero Section
- **Full-width gradient background** (purple to darker purple)
- Large hero image showcasing latest product (iPhone 17, Max package)
- Overlaid headline in white with gradient text effect
- Dual CTAs: primary (solid purple) + secondary (outline with blur)
- Breadcrumbs below hero

### Article Cards
- **Product Card**: Image top, gradient overlay, title, price, CTA
- **Blog Card**: Featured image, category tag (purple pill), headline, excerpt, read time
- Hover effect: subtle lift (translate-y-1) and shadow increase
- Corner badges for "جديد" (new) or "عرض خاص" (special offer)

### Content Sections
- **Product Showcase**: Alternating left/right image-text layouts
- **Feature Grid**: Icons + titles + descriptions (3 columns)
- **Pricing Tables**: Comparison cards with highlighted "recommended" option
- **Testimonials**: Cards with quotation marks, customer photo placeholder, star ratings

### Forms & CTAs
- **Primary Button**: Solid purple, white text, rounded-lg, shadow
- **Secondary Button**: Outline purple, purple text, backdrop-blur on images
- **Input Fields**: Rounded borders, purple focus ring
- **Subscribe Box**: Email + CTA in gradient purple box

### Footer
- Multi-column (products, services, support, about)
- Social media icons in brand colors
- Newsletter signup
- Legal links and language selector

---

## Images Strategy

### Hero Images
- Large hero banner (1920x800px) for each article/product page
- Product photography: iPhone 17 Pro/Air, Galaxy devices, MacBook
- Lifestyle shots: People using 5G, watching content on Max

### Article Images
- Featured images (800x500px) for blog cards
- In-content product shots (600x400px)
- Icon illustrations for features (256x256px)

### Placement
- Homepage: Rotating hero carousel with 3-5 product highlights
- Category pages: Banner image per category
- Article pages: Hero + 2-3 supporting images
- Sidebar: Promotional banners (300x250px)

---

## SEO & Google Ads Optimization

### Meta Elements
- Arabic title tags with keywords: "آيفون 17 برو - احصل عليه الآن من زين الكويت"
- Meta descriptions: 155 characters, include CTA
- Schema markup: Article, Product, Organization
- Open Graph images for social sharing

### Keyword Integration
Primary: زين الكويت، باقات الإنترنت، 5G، آيفون 17، ماكس زين
Secondary: أقساط سهلة، eSIM، شاهد VIP، ديزني بلس
Long-tail: أحدث عروض زين الكويت، باقات زين ماكس مع ترفيه

### Content Structure
- H1: One per page with primary keyword
- H2: Section headers with secondary keywords
- Internal linking to related products/services
- External links to Zain shop pages
- Alt text for all images in Arabic

---

## Responsive Behavior
- Mobile-first design with RTL support
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly tap targets (min 44px)
- Collapsible navigation menu on mobile
- Single column article layout on mobile
- Optimized image loading (lazy loading)

---

## Animations
**Minimal and purposeful:**
- Fade-in on scroll for article cards
- Smooth transitions on hover (0.3s ease)
- Gradient animation on hero CTA buttons
- No auto-playing carousels (user-controlled only)