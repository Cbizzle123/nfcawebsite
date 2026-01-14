# NFCA Website Design Directive

## Overview
Design specifications and implementation guide for the National Fish & Chip Awards website. This is a visual design prototype intended for rebuild in Astro.

## Brand Identity

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Primary (Yellow) | `#ffc72c` | CTAs, highlights, badges |
| Primary Hover | `#e6b327` | Button hover states |
| Dark | `#231f20` | Background, text on light |
| Surface | `#2a2627` | Cards, elevated content |
| Surface Elevated | `#332f30` | Nested cards, dropdowns |

### Typography
- **Font Family**: Inter (with system fallbacks)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
- **Scale**: xs (12px), sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px), 3xl (30px), 4xl (36px), 5xl (48px), 6xl (60px)

### Design Tokens
All design tokens are defined in `design/css/variables.css` as CSS custom properties for easy theming and Astro migration.

## File Structure

```
design/
├── index.html          # Home page
├── categories.html     # Award categories
├── rules.html          # Entry rules
├── judging.html        # Judging process
├── case-studies.html   # Winner stories
├── contact.html        # Contact form
├── css/
│   ├── variables.css   # Design tokens
│   ├── base.css        # Reset & typography
│   ├── components.css  # Reusable components
│   ├── layout.css      # Header, footer, layout
│   ├── utilities.css   # Utility classes
│   └── pages/          # Page-specific styles
│       ├── home.css
│       ├── categories.css
│       ├── rules.css
│       ├── judging.css
│       ├── case-studies.css
│       └── contact.css
├── js/
│   └── main.js         # Interactivity
└── images/             # Static assets
```

## Component Library

### Buttons
```html
<a href="#" class="btn btn--primary">Primary Button</a>
<a href="#" class="btn btn--secondary">Secondary Button</a>
<a href="#" class="btn btn--ghost">Ghost Button</a>

<!-- Sizes -->
<a href="#" class="btn btn--primary btn--sm">Small</a>
<a href="#" class="btn btn--primary btn--lg">Large</a>
```

### Cards
```html
<article class="card">
  <img src="..." alt="..." class="card__image">
  <div class="card__content">
    <span class="card__tag">Category</span>
    <h3 class="card__title">Title</h3>
    <p class="card__description">Description</p>
    <div class="card__meta">
      <span>Meta info</span>
    </div>
  </div>
</article>
```

### Accordion
```html
<div class="accordion">
  <div class="accordion__item" data-state="open">
    <button class="accordion__trigger" aria-expanded="true">
      <span>Question</span>
      <svg class="accordion__icon">...</svg>
    </button>
    <div class="accordion__content" data-state="open">
      <p>Answer content</p>
    </div>
  </div>
</div>
```

### Timeline
```html
<div class="timeline">
  <div class="timeline__item">
    <div class="timeline__marker"></div>
    <div class="timeline__content">
      <span class="timeline__step">Step 1</span>
      <h3 class="timeline__title">Title</h3>
      <p class="timeline__description">Description</p>
    </div>
  </div>
</div>
```

### Callout/Alert
```html
<div class="callout callout--warning">
  <svg class="callout__icon">...</svg>
  <div class="callout__content">
    <p class="callout__title">Title</p>
    <p class="callout__text">Message</p>
  </div>
</div>
```

### Grid System
```html
<div class="grid grid--2">...</div>  <!-- 2 columns -->
<div class="grid grid--3">...</div>  <!-- 3 columns -->
<div class="grid grid--4">...</div>  <!-- 4 columns -->
```

## Page Templates

### Home
- Hero section with animated stats
- Featured categories grid
- "Why Enter" benefits section
- Judging preview steps
- Testimonial/case study feature
- Key dates callout
- Sponsor logos
- CTA section

### Categories
- Sticky tab navigation by group (A, B, C, D)
- Featured category cards with images
- Compact category cards for secondary awards
- Modal for category details

### Rules
- Accordion sections for eligibility, requirements, etc.
- AI policy warning callout
- Sticky sidebar navigation
- Key dates widget
- CTA widget

### Judging
- Principles grid (4-up icons)
- Visual timeline with numbered steps
- Judge cards grid
- Scoring breakdown with animated bars

### Case Studies
- Featured case study with stats
- Case study card grid
- Impact statistics section

### Contact
- Contact form with validation
- Contact info sidebar
- Social links
- FAQ accordion

## Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| sm | 640px | 2-column grids |
| md | 768px | Typography scaling, nav |
| lg | 1024px | Full nav, 3-4 column grids |
| xl | 1280px | Max container width |
| 2xl | 1536px | Wide containers |

## Accessibility Considerations

- Skip link for keyboard navigation
- Proper heading hierarchy
- ARIA labels on interactive elements
- Focus visible states
- Sufficient color contrast (WCAG AA)
- Reduced motion support (via prefers-reduced-motion)

## Astro Migration Notes

1. **Components**: Each BEM block maps to an Astro component
2. **Props**: Card titles, descriptions, images become component props
3. **Slots**: Content areas use Astro slots
4. **Styles**: Import page CSS in frontmatter, use scoped styles
5. **JS**: Replace with Astro client:load directives where needed
6. **Images**: Use Astro's Image component for optimization
7. **Content**: Move static content to markdown/MDX collections

## Future Integration

- **AwardsForce**: Add iframe or API integration space
- **Analytics**: Add data attributes for event tracking
- **CMS**: Content collections for categories, case studies

## Dependencies

- Google Fonts: Inter (loaded via Google Fonts API)
- No external CSS frameworks
- No external JS libraries (vanilla JS only)

## Performance Targets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s
