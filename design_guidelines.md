# EcoTrack Design Guidelines

## Design Approach
**Hybrid Approach:** Combining Material Design's data visualization principles with Notion/Linear's clean dashboard aesthetics and Duolingo's engaging gamification patterns. This creates a professional yet approachable experience that balances utility with user engagement.

## Typography System

**Font Family:** Inter (primary), fallback to system sans-serif
- **Display/Hero:** text-5xl to text-6xl, font-bold (landing page hero)
- **Page Titles:** text-3xl to text-4xl, font-bold
- **Section Headers:** text-2xl, font-semibold
- **Subsection Headers:** text-xl, font-semibold
- **Card Titles:** text-lg, font-medium
- **Body Text:** text-base, font-normal
- **Captions/Metadata:** text-sm, font-normal
- **Micro-text:** text-xs, font-normal (for chart labels, timestamps)

## Layout & Spacing System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- **Component padding:** p-4 to p-6 for cards, p-8 for larger containers
- **Section margins:** mb-8 to mb-12 between major sections
- **Element gaps:** gap-4 for related items, gap-6 to gap-8 for sections
- **Container max-widths:** max-w-7xl for dashboard content areas

**Dashboard Layout:**
- Fixed sidebar navigation: w-64 on desktop, collapsible hamburger menu on mobile
- Main content area: Full width minus sidebar with max-w-7xl container
- Grid system for dashboard widgets: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-6

## Page-Specific Layouts

### Landing Page
**Hero Section (80vh):**
- Split layout: 60% content (left) / 40% hero illustration/image (right) on desktop
- Centered stack on mobile
- Large headline (text-5xl), supporting text (text-xl), prominent CTA button
- Background: Subtle gradient overlay with abstract eco-themed illustration
- Include trust indicators: "10,000+ users tracking emissions" with small icon

**Feature Showcase:**
- 3-column grid on desktop (grid-cols-3), single column on mobile
- Each feature card: Icon (top), title (text-xl), description (text-base)
- Cards with subtle shadow and hover lift effect (translate-y-1)

**How It Works Section:**
- 4-step process: Horizontal timeline on desktop, vertical on mobile
- Numbered circular badges, connecting line between steps
- Icons + brief descriptions for each step

**Social Proof:**
- 2-column grid: Testimonial cards with user avatar, quote, name, emission reduction stat
- Metrics row: 3-4 stat boxes showing impact (e.g., "2M kg CO₂ saved")

**CTA Section:**
- Full-width banner with blurred background image
- Centered content: Bold headline, subtext, primary CTA button with backdrop-blur-sm bg-white/10

### Dashboard Page
**Top Stats Bar:**
- 4-column grid: Today's emissions, Weekly total, Monthly total, Reduction percentage
- Each stat card: Large number (text-3xl), label (text-sm), trend indicator (arrow icon)

**Main Chart Area:**
- Full-width card containing emissions trend chart
- Toggle buttons for time range: Day/Week/Month/Year
- Legend below chart with category dots and labels

**Category Breakdown:**
- 2-column grid on desktop: Left = Pie/Donut chart, Right = Category list with bars
- Each category row: Icon, label, emission amount, horizontal bar indicator

**Recent Activities:**
- Card with scrollable list of logged activities
- Each activity: Icon, description, timestamp, emission value (aligned right)

### Activity Log Page
**Form Layout:**
- Single-column centered form (max-w-2xl)
- Section groups for each category (Transport, Energy, Food, Shopping)
- Each section: Expandable accordion with icon header
- Form fields: Labels above inputs, help text below in text-sm
- Real-time CO₂ calculation display: Sticky summary card on right (desktop) or bottom (mobile)

### Insights Page
**Recommendations Grid:**
- Masonry-style card layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each card: Impact icon, recommendation text, potential savings, "Learn More" link
- Priority system: High-impact recommendations have subtle glow effect

**Achievement Gallery:**
- Grid of badge cards (grid-cols-3 md:grid-cols-4 lg:grid-cols-6)
- Each badge: Circular icon container, badge name, unlock status
- Locked badges: Reduced opacity with lock icon overlay
- Progress bars beneath locked badges showing completion percentage

**Comparison Section:**
- Your emissions vs. average user chart
- 2-column comparison table with iconography

## Component Library

### Navigation
**Sidebar (Desktop):**
- Full-height fixed sidebar with logo at top
- Nav items: Icon (left) + Label, hover state with subtle background
- Active state: Bold font + indicator bar on left edge
- User profile section at bottom with avatar, name, settings icon

**Mobile Navigation:**
- Top bar with logo (left), hamburger menu (right)
- Slide-in drawer overlay with same nav structure as sidebar

### Cards
**Standard Card:**
- Rounded corners (rounded-lg), subtle shadow (shadow-md)
- Padding: p-6, background with slight border
- Header: Title (text-xl) with optional icon, action button (top-right)
- Content area with appropriate spacing

**Stat Card:**
- Compact version (p-4)
- Icon or visual element (top or left)
- Large number (text-3xl font-bold) with label beneath (text-sm)

### Buttons
**Primary CTA:** px-6 py-3, text-base font-medium, rounded-lg
**Secondary:** Same size, outlined variant
**Icon Buttons:** Square (h-10 w-10), rounded-md
**Link Buttons:** text-base font-medium, underline on hover

### Forms
**Input Fields:**
- Full-width default, label above (text-sm font-medium)
- Input height: h-12, rounded-md, px-4
- Focus state: Ring effect (ring-2)
- Error state: Red border + error message below (text-sm)

**Select Dropdowns:**
- Match input styling, chevron icon on right
- Dropdown menu: Rounded shadow overlay, max-height with scroll

### Charts (Recharts)
**Line/Area Charts:**
- Grid lines: Subtle, dashed
- Axis labels: text-xs
- Tooltips: Rounded card with shadow, show values with icons
- Legend: Horizontal below chart, icon + label pairs

**Pie/Donut Charts:**
- Center label showing total value
- Segments with hover state (slight expand)
- Legend on right or below with percentages

### Badges & Achievements
**Badge Container:**
- Circular or shield-shaped container (h-20 w-20 or larger)
- Icon centered, border or glow effect for unlocked
- Lock icon overlay for locked badges (opacity-50)

**Progress Indicators:**
- Horizontal bars: h-2, rounded-full, with fill percentage
- Circular progress: SVG-based ring showing completion

### Data Tables
**Activity Log Table:**
- Striped rows for readability
- Column headers: text-sm font-semibold, sticky on scroll
- Row height: py-3, px-4 for cells
- Icon + text combinations in columns
- Right-aligned numerical data

## Animations
Use Framer Motion sparingly:
- **Page transitions:** Simple fade (duration: 0.2s)
- **Card entry:** Stagger children on dashboard load (delay: 0.05s per item)
- **Number counters:** Animate stat values on initial load only
- **Chart reveals:** Simple fade-in, no complex path animations
- **Hover states:** Subtle lift (translateY: -2px) on cards only

## Icons
**Library:** Lucide-react
**Usage:**
- Navigation icons: 20x20px (w-5 h-5)
- Feature/category icons: 24x24px (w-6 h-6)
- Hero section icons: 32x32px (w-8 h-8)
- Badges: 48x48px or larger (w-12 h-12)

**Icon Categories:**
- Transport: Car, Bus, Bicycle, Footprints
- Energy: Zap, Lightbulb, Home, Flame
- Food: Apple, Utensils, Leaf
- Shopping: ShoppingBag, Package
- Achievements: Award, Trophy, Star, CheckCircle

## Images

**Landing Page Hero:**
- Large hero image: Abstract eco-themed illustration showing earth, leaves, and renewable energy symbols
- Placement: Right side of hero section (40% width), extends to viewport edge
- Style: Modern, minimal illustration with transparency, blends with background

**Dashboard Placeholders:**
- Empty state illustrations for when no data is logged
- Small inline icons for category representations
- User avatar placeholder (circular, 40x40px default, 64x64px in profile)

**Insights Section:**
- Small illustrative icons for each recommendation type
- Achievement badge imagery: Unique icon designs for each milestone

## Responsive Breakpoints
- **Mobile:** < 768px - Single column, stacked navigation
- **Tablet:** 768px - 1024px - 2-column grids, sidebar collapses
- **Desktop:** > 1024px - Full sidebar, 3-column grids, optimal chart sizes

## Accessibility
- All interactive elements: Keyboard navigable with visible focus states (ring-2)
- Form inputs: Associated labels, ARIA attributes
- Charts: Include data table alternative (toggleable view)
- Color contrast: Ensure all text meets WCAG AA standards
- Icon buttons: Include aria-label for screen readers
- Skip navigation link for keyboard users