# Dekoor - Furniture Store Website

Website toko furniture modern dengan desain responsif dan API integration.

## Quick Start

```bash
# Buka langsung di browser
index.html

# Atau gunakan local server
python -m http.server 8000
# Buka http://localhost:8000
```

## Pages

### 1. **Landing Page** (`index.html`)
- Hero section dengan featured product
- Why Choose Us
- Partners showcase
- Furniture recommendations dengan accordion
- Best seller carousel (API-powered)
- Newsletter subscription

### 2. **About Us** (`pages/about.html`)
- Company story
- Mission, Vision, Values
- Team showcase

### 3. **Furniture** (`pages/furniture.html`)
- Products grid dari API
- Filter by category (All, Sofas, Beds, Chairs, Tables)
- URL parameters support

### 4. **Partnerships** (`pages/partnerships.html`)
- 25+ partnered brands
- Partner logos showcase
- Partnership benefits

### 5. **Contact** (`pages/contact.html`)
- Contact form
- Contact information
- Form validation

## API Integration

### DummyJSON Furniture API
```javascript
Endpoint: https://dummyjson.com/products/category/furniture
Method: GET
```

**Data yang diambil:**
- 5 real furniture products
- Product images (webp format)
- Real prices, brands, descriptions
- Stock, ratings, reviews

**Products:**
1. Annibale Colombo Bed - $1900
2. Annibale Colombo Sofa - $2500
3. Bedside Table African Cherry - $300
4. Knoll Saarinen Executive Chair - $500
5. Wooden Bathroom Sink - $800

### Newsletter API
```javascript
Endpoint: https://jsonplaceholder.typicode.com/posts
Method: POST
```

## Features

### Navigation
- Multi-page dengan routing
- Dropdown menu (Furniture categories)
- Logo clickable ke home
- Active state pada current page
- Hamburger menu (mobile)
- Sidebar navigation (mobile)

### Carousel (Landing Page)
- 4 cards visible (desktop)
- 2 cards visible (mobile)
- Auto-play 3.5s
- Manual navigation (arrows)
- Infinite loop
- Active card zoom effect
- Price & name display
- Smooth sliding animation

### Responsive
- Desktop: 1440px+
- Laptop: 1024px - 1440px
- Tablet: 768px - 1024px
- Mobile: < 768px

### Animations
- Smooth transitions
- Hover effects
- Scroll animations
- Slide-up text reveal
- Elastic bounce easing

## Design System

### Colors
```css
Primary:    #2F241F  (Dark Brown)
Secondary:  #E5F0B6  (Light Green)
Accent:     #553B33  (Brown)
Background: #FCFAFA  (Off White)
Text:       #667085  (Grey)
Black:      #101828
```

### Typography
```css
Font Family: 'Inter', sans-serif
Weights: 400, 500, 700, 800

Headings:
- H1: 64px/72px (desktop), 32px (mobile)
- H2: 48px
- H3: 24px
- H4: 20px

Body: 16px
Small: 14px
Label: 24px
```

### Spacing
```css
Section padding: 80px 142px (desktop), 40px 30px (mobile)
Gap: 16px, 24px, 36px, 48px
Border radius: 8px, 12px
```

## Technologies

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Custom Properties
- **jQuery 3.6.0**: DOM, AJAX, Animations
- **APIs**: DummyJSON, JSONPlaceholder
- **Fonts**: Google Fonts (Inter)

## Mobile Features

### Navbar
- Logo kiri (107px × 32px)
- Hamburger icon kanan (24px)
- Clean minimalist design

### Sidebar Menu
- Slide dari kanan
- Width: 80% (max 320px)
- Dark overlay
- Auto-close on link click

### Carousel
- 2 cards display
- Card pertama active
- Touch-friendly arrows
- Optimized animations

## Code Principles

- **KISS**: Kode simple dan straightforward
- **YAGNI**: Hanya fitur yang diperlukan
- **DRY**: Reusable functions
- **SOLID**: Separation of concerns
- **Clean**: No inline comments

## Performance

- No hardcoded fallback data
- API-driven content
- Optimized images (webp, CDN)
- Fast transitions (400-600ms)
- Minimal re-renders
- Lazy animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Development Notes

### CSS Organization
- Global styles di `css/style.css`
- Media queries di bagian bawah
- Component-based naming
- No conflicting classes

### JavaScript
- `js/script.js`: Landing page (carousel, accordion, newsletter)
- `js/furniture.js`: Products filtering & display

### HTML Pages
- Consistent header/footer
- Semantic markup
- SEO-friendly
- Accessibility ready

## Highlights

1. **100% API Integration** - No static data
2. **Fully Responsive** - Mobile-first approach
3. **Clean Code** - Production-ready
4. **Multi-page** - Complete website
5. **Interactive** - Smooth UX
6. **Organized** - Clean folder structure

## License

MIT License - Free to use and modify

---

Developed using jQuery
