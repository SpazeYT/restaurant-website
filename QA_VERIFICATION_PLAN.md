# Restaurant Website QA Verification Plan

## Scope
Independent verification of premium restaurant/café website against:
- DESIGN: Typography, spacing, color consistency, responsive behavior
- FUNCTIONALITY: Navigation, reservation flows, menu, gallery, contact, forms
- ACCESSIBILITY: WCAG 2.1 AA (axe-core, keyboard, screen reader)
- SEO: Structured data, metadata, Open Graph, sitemap
- PERFORMANCE: Lighthouse ≥95, Core Web Vitals
- USABILITY: Touch targets, interaction patterns, reduced motion

## Test Environment
- **Browser matrix**: Chromium (1280x800), Chrome Mobile (iPhone 13 emu), Safari Mobile (iPhone 13 emu)
- **Visual matrix**: 10 responsive viewports (320–1440px)
- **Server**: `npm run dev` → `http://localhost:3000`
- **Reports**: `playwright-report/`, `test-results/`, `visual-screenshots/`

## Verification Categories

### 1. Design & UI Audit
| Check | Tool/Method | Pass Criteria |
|------|-------------|---------------|
| Typography scale (Inter/Playfair) | Manual + CSS variable check | 4px grid, 1.5 line height, fluid `clamp()` |
| Color contrast (4.5:1 AA) | axe-core + manual spot-check | All text ≥ 4.5:1 (3:1 large text) |
| Spacing consistency | Visual inspection | 4px grid system throughout |
| Responsive breakpoints | Playwright visual test matrix | No horizontal overflow, no header collisions |
| Animations (Framer Motion) | Reduced-motion toggle | Respects `prefers-reduced-motion`, no layout shift |
| Touch targets | Visual audit + manual tap | ≥ 44px × 44px interactive areas |

### 2. Functional Test Suites
**Navigation & Layout**
- Mobile burger menu: open/close, Escape focus return, tab trap
- Header slots collision: logo, primary nav, CTA, burger at 768px
- Hash navigation: anchor links scroll sections into view
- Body scroll lock on mobile menu open

**Reservation System**
- Date/time selection (min 15min increments, past dates disabled)
- Guest count validation (1–20)
- Form validation (required fields, email format, phone)
- Submit flow with loading state
- Success/error toast messages

**Menu & Gallery**
- Category filtering (Starters, Mains, Desserts, Drinks)
- Lightbox: open/close, arrow navigation, Escape focus return
- Image optimization: `next/image` with `loading="lazy"`, WebP/AVIF
- Before/after slider (if implemented)

**Contact & Footer**
- Contact form validation
- Footer navigation, social links, copyright
- Newsletter signup (if implemented)

### 3. Accessibility (WCAG 2.1 AA)
| WCAG 2.1 AA | Test Method | Tool |
|-------------|-------------|------|
| 1.1.1 Non-text Content | `alt` attributes, decorative null | axe-core |
| 1.3.1 Info and Relationships | Semantic HTML, heading hierarchy | axe-core |
| 1.4.3 Contrast (Minimum) | 4.5:1 normal, 3:1 large | axe-core |
| 1.4.4 Resize Text | 200% zoom no loss | Manual |
| 1.4.10 Reflow | 320px viewport no horizontal scroll | Visual test |
| 2.1.1 Keyboard | All interactive reachable | Keyboard navigation test |
| 2.1.2 No Keyboard Trap | Menus, lightboxes close on Escape | Functional spec |
| 2.4.3 Focus Order | Logical DOM order, visible focus ring | Manual |
| 2.4.7 Focus Visible | `:focus-visible` on all interactive | Manual |
| 2.5.1 Pointer Gestures | Tap targets ≥ 44px | Visual audit |
| 2.5.3 Label in Name | Accessible name = visible label | axe-core |
| 4.1.2 Name, Role, Value | ARIA roles, states, properties | axe-core |

### 4. SEO & Metadata
| Check | Tool |
|------|------|
| Structured data (LocalBusiness, Menu, Review) | Google Rich Results Test |
| Open Graph / Twitter Cards | Meta tags, image dimensions |
| Meta tags per page | Title ≤ 60 chars, description ≤ 160 chars |
| Sitemap.xml + robots.txt | `/sitemap.xml`, `/robots.txt` |
| Canonical tags | Correct per page |
| Structured data validation | `JSON-LD` schema.org |

### 5. Performance (Lighthouse ≥95)
| Metric | Target |
|--------|--------|
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| TTFB | < 600ms |
| FCP | < 1.8s |
| Speed Index | < 3.4s |

### 6. Usability & Edge Cases
- Reduced motion preference (`@media (prefers-reduced-motion: reduce)`)
- Dark mode toggle (CSS variables persist)
- Image fallback (Unsplash/placeholder domains)
- Network throttling (Slow 3G, offline)
- Error boundaries (404, 500 pages)
- Form submission failure handling
- Copy/paste on mobile, autofill compatibility

## Defect Reporting Format

### Severity Levels
| Level | Criteria | Resolution |
|-------|----------|------------|
| **Critical** | Blocks release (security, data loss, total failure) | Fix before merge |
| **High** | Major usability impact (broken flow, WCAG violation) | Fix before merge |
| **Minor** | Visual polish, non-critical UX, performance < 95 | Fix post-release |
| **Suggestion** | Enhancement, design refinement | Backlog |

### Evidence Required per Defect
- **Screenshot**: Full-page + element crop
- **Console log**: `console.error`, `console.warn`, `unhandledrejection`
- **Network request**: Failed/blocked requests, timing, status codes
- **Reproduction steps**: Exact sequence (URL, viewport, actions)
- **Expected vs Actual**: Clear contrast
- **WCAG reference**: Specific success criterion if accessibility

### Defect Template
```markdown
## [SEVERITY] [Component] — [Brief Title]

**Steps to Reproduce**:
1. Navigate to `/page`
2. Set viewport to `375x740`
3. Click [element]
4. [Action]

**Expected**: [What should happen]
**Actual**: [What happens]

**Evidence**:
- Screenshot: `tests/visual-screenshots/defect-XXXX.jpg`
- Console: `TypeError: ...`
- Network: `GET /api/reservations 500`

**WCAG Reference**: [e.g., 1.4.3 Contrast (Minimum)]

**Proposed Fix**: [Technical suggestion]
```

## Next Steps
1. Wait for Lead Developer to integrate Co-Developers' work
2. Run full test suite: `npm run test:e2e`
3. Run Lighthouse CI: `npx lighthouse http://localhost:3000 --output json --output-path lighthouse-report.json`
4. Report defects in `QA_DEFECTS_LOG.md`
5. Retest fixes until green

---
*Prepared by Quality Assurance | $(date '+%Y-%m-%d')*