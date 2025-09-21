# Persian Mini App Center - Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Telegram's native interface, Apple App Store, and modern DEX platforms like Uniswap, while maintaining Persian cultural aesthetics and dark-first design principles.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary:**
- Primary: Persian Blue `203 80% 53%` (#1C9CEA)
- Accent: Persian Pink `329 89% 74%` (#F77EBD) 
- Background: Deep charcoal `0 0% 7%` to `0 0% 12%` (#121212 - #1E1E1E)
- Surface: `0 0% 15%` (#262626)
- Text Primary: `0 0% 100%` (#FFFFFF)
- Text Secondary: `0 0% 53%` (#888888)

**Light Mode Adaptation:**
- Background: `0 0% 98%` (#FAFAFA)
- Surface: `0 0% 100%` (#FFFFFF)
- Text Primary: `0 0% 13%` (#212121)

### B. Typography
- **Primary Font:** Inter (Google Fonts) - Clean, modern, excellent for Persian/Latin text
- **Display Font:** Vazirmatn (Google Fonts) - Persian-optimized display font
- **Hierarchy:** 
  - Headers: Vazirmatn Bold (32px, 24px, 20px)
  - Body: Inter Regular/Medium (16px, 14px)
  - Captions: Inter Regular (12px)

### C. Layout System
**Tailwind Spacing Primitives:** Consistent use of 2, 4, 6, 8, 12, 16 units
- Mobile-first responsive design
- 16px base spacing unit for comfortable touch targets
- 8px micro-spacing for tight component relationships
- 24px+ macro-spacing between major sections

### D. Component Library

**Navigation:**
- Bottom tab navigation (Telegram native pattern)
- Floating action button for key actions
- Breadcrumb navigation for deep hierarchies

**Cards & Surfaces:**
- Glassmorphism effects with 8px border radius
- Subtle backdrop blur with 20% opacity overlays
- Elevated cards with soft shadows in light mode

**Forms & Inputs:**
- Rounded input fields (8px radius) with Persian Blue focus states
- Floating labels with smooth transitions
- Error states using warm red `0 70% 60%`

**Data Display:**
- List views with alternating subtle backgrounds
- Grid layouts for app/token browsing (2-3 columns mobile, 4-6 desktop)
- Chart components with Persian Blue/Pink gradient fills

**Overlays:**
- Modal dialogs with glassmorphism backdrop
- Toast notifications with subtle entrance animations
- Bottom sheets for mobile-optimized interactions

### E. Animations
**Minimal & Purposeful:**
- Smooth page transitions (300ms ease-out)
- Micro-interactions on buttons/cards (200ms)
- Loading states with Persian Blue pulse effects
- Avoid complex animations - prioritize performance

## Key Design Principles

1. **Persian-First Design:** RTL layout support, Persian typography hierarchy, cultural color preferences
2. **Dark-First Approach:** Optimized for low-light usage, energy efficiency on OLED displays
3. **Telegram Native Feel:** Consistent with user expectations from Telegram interface patterns
4. **Touch-Optimized:** 44px minimum touch targets, thumb-friendly navigation zones
5. **Performance-Conscious:** Minimize visual complexity that could impact mini-app performance

## Images
**Hero Sections:** Small, focused hero areas (max 40vh) featuring Persian geometric patterns or abstract blockchain visualizations with Persian Blue gradients. Use subtle overlay textures rather than large photography.

**App Icons:** 64x64px rounded squares with consistent styling, utilizing the primary color palette for brand recognition within the ecosystem.

This design system balances modern web aesthetics with Persian cultural elements while maintaining optimal performance for Telegram's mini-app environment.