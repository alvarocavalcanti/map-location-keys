# Release Notes

## Version 2026-12-01

### Bug Fix: Mobile Button Overflow

- Fixed action button labels (Edit, Show, Save, Cancel) overflowing their buttons in narrow and mobile popovers
- Action rows now reflow to two columns below 480px; the layout is unchanged at 500px and wider

---

## Version 2026-07-11

### GM View Player Information Setting

- Added a new Settings option to show Player Information directly in the GM location key list
- When enabled, Player Information is displayed beneath the primary location details for each expanded location key

---

## Version 2026-06-16

### Bug Fixes

- Fix changelog displaying every time a new session starts by persisting the dismissal state correctly.

---

## Version 2026-05-25

### Bug Fix: PROP Item Edit

- Fixed a bug where clicking **Edit** on a location key attached to a PROP layer item would silently close the accordion and return to the list instead of opening the edit form
- Root cause: PROP items (images/tokens) may have no text, producing an empty name that broke the URL routing

---

## Version 2026-04-20

### Player Edit Permission Toggle

- GMs can now control whether players can edit Player Information per location key
- New pencil icon toggle next to the "show to players" button in the location key list
- Toggle is disabled when the location is not visible to players
- Defaults to "editable" for new and existing location keys
- Checkbox also available in the location key edit form

---

## Version 2026-02-27

### Analytics Cleanup

- Removed Vercel Analytics and Speed Insights dependencies
- Consolidated all event tracking to use Google Analytics (gtag.js) only
- Reduced bundle size and external requests

---

## Version 2026-02-04

### Major Tech Stack Modernization

**Complete migration from Bootstrap to Tailwind CSS** resulting in significant performance improvements.

#### Performance Improvements

- **Bundle Size Reduction**: 24% smaller total bundle
  - CSS: 235.98 KB → 15.10 KB (93.6% reduction)
  - JavaScript: 581.83 KB → 524.34 KB (9.9% reduction)
  - Total (gzipped): 212.63 KB → 162.70 KB (23.5% reduction)
- **Module Optimization**: 48% fewer modules transformed (656 → 342)
- **Dependencies**: Reduced from 29 to 26 packages

#### Technical Changes

- Replaced Bootstrap 5 + react-bootstrap with Tailwind CSS v4
- Replaced analytics wrapper packages with direct gtag.js integration
- Converted all Bootstrap Accordions to custom Tailwind collapsible components
- Maintained all existing functionality with improved performance
- Enhanced dark mode support with better color contrast
- Cleaner, more maintainable component code

#### Visual Improvements

- Improved text readability in both light and dark modes
- Better color contrast throughout the UI
- Consistent styling with Owlbear Rodeo theme
- Smoother hover states and transitions
- Custom collapsible sections with animated chevron icons
- Responsive grid layouts for buttons and controls

---
