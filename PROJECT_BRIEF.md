# Restaurant Website Project Brief

## Overview
Premium restaurant/cafeteria website built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion. Mobile-first responsive design with comprehensive Playwright testing.

## Tech Stack
- **Framework**: Next.js 16.5.3 (App Router)
- **Language**: TypeScript 5.6+
- **Styling**: Tailwind CSS 4.3 + Turbopack
- **Animations**: Framer Motion
- **Testing**: Playwright 1.66.1 (43 tests: 3 functional + 40 visual)
- **Accessibility**: @axe-core/playwright
- **Performance**: Lighthouse integration

## Visual Test Matrix
- 10 viewport widths: 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440px
- 3 functional browsers: Chromium (desktop), Chrome Mobile (iPhone 13 emulation), Safari Mobile (iPhone 13 emulation)

## Architecture
```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Homepage
│   ├── menu/            # Menu page
│   ├── reservations/    # Reservation system
│   ├── about/           # About page
│   ├── contact/         # Contact page
│   └── gallery/         # Gallery page
├── components/          # Reusable UI components
├── styles/              # Global CSS & Tailwind config
└── lib/                 # Utilities, types, data
```

## Design System Requirements
- **Typography**: Inter (sans-serif) + Playfair Display (serif)
- **Color Palette**: Premium dark/light mode with primary accent
- **Spacing**: 4px grid system
- **Breakpoints**: Mobile (≤640px), Tablet (640-1024px), Desktop (≥1024px)
- **Animations**: Smooth, reduced-motion compliant, performant

## Accessibility Standards
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Color contrast 4.5:1 minimum
- Touch targets ≥ 44px
- ARIA labels on interactive elements

## Performance Targets
- Lighthouse score ≥ 95 (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Image optimization: Next.js Image component with `loading="lazy"`

## SEO Requirements
- Structured data (LocalBusiness, Menu, Review)
- Open Graph / Twitter cards
- Meta tags per page
- Sitemap + robots.txt
- PageSpeed Insights optimization

## Co-Developer Assignments

### Co-Developer 1: Frontend Lead & Design Implementation
**Responsibilities:**
- **Homepage & Hero Section**
  - Create captivating hero with dynamic animations using Framer Motion
  - Implement scroll-based parallax effects
  - Design brand introduction & value proposition
  - Build menu showcase section with filtering/galleries
  - Create about section with timeline/storytelling

- **Visual Design & Branding**
  - Establish color system (primary, accent, background, foreground)
  - Define typography scale & font combinations
  - Create component library (cards, buttons, forms, nav)
  - Design mobile-first responsive layouts
  - Implement dark mode toggle functionality

- **Interactive Elements**
  - Build reservation system UI
  - Create menu item cards with hover states
  - Design gallery lightbox functionality
  - Implement image carousels/sliders
  - Build contact form with validation

- **Accessibility & UX**
  - Ensure WCAG 2.1 AA compliance
  - Implement keyboard navigation
  - Add ARIA labels and semantic HTML
  - Conduct accessibility testing

**Deliverables:**
- Complete component library (6+ pages, 8+ components)
- Responsive design system
- Framer Motion animations
- Tailwind CSS integration
- Accessibility testing report

### Co-Developer 2: System Integration & Features
**Responsibilities:**
- **Reservation & Ordering System**
  - Build reservation interface (date/time selection)
  - Implement online ordering system (demo functionality)
  - Create payment gateway integration (demo/stripped)
  - Add calendar scheduling with availability logic
  - Build admin dashboard (simplified)

- **Data & Content Management**
  - Create menu item management system
  - Implement blog/articles section
  - Build gallery with categories
  - Setup contact form handling
  - Integrate content CMS

- **Technical Integration**
  - Implement API integration (demo/fake)
  - Build form validation & error handling
  - Create search & filtering functionality
  - Setup email notification system
  - Implement loading states & error pages

- **Testing & Quality**
  - Integrate Playwright tests for new features
  - Set up Lighthouse CI/CD integration
  - Create test automation for forms & reservations
  - Implement accessibility testing coverage

**Deliverables:**
- Reservation & ordering system (functional)
- Content management tools
- API integration layer
- End-to-end test coverage
- Performance monitoring setup

### Lead Developer: Architecture & Integration
**Responsibilities:**
- **Project Architecture**
  - Review and approve all component design
  - Ensure code quality standards
  - Set up build system & deployment
  - Implement CI/CD pipeline
  - Review performance metrics

- **Quality Assurance**
  - Code review of both Co-Developers' work
  - Resolve technical conflicts
  - Ensure test coverage targets met
  - Validate accessibility compliance
  - Review SEO implementation

- **Project Management**
  - Track feature completion
  - Monitor performance metrics
  - Coordinate between Co-Developers
  - Prepare for QA review
  - Ensure delivery timeline

**Deliverables:**
- Final integrated codebase
- Performance audit report
- Accessibility compliance report
- SEO optimization report
- Ready for QA verification