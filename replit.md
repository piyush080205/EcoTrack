# EcoTrack - Carbon Footprint Tracker

## Overview
EcoTrack is a comprehensive web application that helps users measure, visualize, and reduce their personal carbon emissions. Built with React, TypeScript, and a modern tech stack, it provides an intuitive interface for tracking daily activities and their environmental impact.

**Tagline:** Track your habits. Reduce your impact.

## Current State
**Phase:** Task 1 Complete - All schemas and frontend components have been built with exceptional visual quality.

**What's Working:**
- Complete data schema for activities, badges, insights, and user statistics
- Beautiful landing page with hero section, features, how-it-works, and CTA
- Comprehensive dashboard with stats, charts (line/pie), category breakdowns, and recent activities
- Activity logging page with tabbed interface for Transport/Energy/Food/Shopping categories
- Real-time CO₂ calculator showing emission estimates
- Insights page with personalized recommendations and achievement badges
- Profile page with data export (CSV) functionality
- Responsive sidebar navigation with theme toggle (light/dark mode)
- Eco-inspired design with soft greens, whites, and neutral grays
- All components using Shadcn UI with proper accessibility

**Next Steps:**
- Task 2: Implement backend API endpoints and storage
- Task 3: Connect frontend to backend with TanStack Query and add final polish

## Project Architecture

### Frontend Stack
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Routing:** Wouter
- **UI Components:** Shadcn UI (Radix UI primitives)
- **Styling:** Tailwind CSS with custom eco-themed design tokens
- **Charts:** Recharts for data visualization
- **State Management:** TanStack Query (React Query v5)
- **Icons:** Lucide React
- **Animations:** Framer Motion (to be integrated)

### Backend Stack
- **Server:** Express.js
- **Storage:** In-memory (MemStorage) - no database needed for MVP
- **API:** RESTful endpoints with Zod validation

### Data Models

#### Activity Schema
```typescript
{
  id: string,
  category: "transport" | "energy" | "food" | "shopping",
  type: string, // e.g., "car", "bus", "electricity", "beef"
  amount: number,
  unit: string, // km, kWh, meals, items
  co2Amount: number, // calculated CO2 in kg
  description?: string,
  date: timestamp
}
```

#### Carbon Conversion Factors
- Transport: Car (0.21), Bus (0.089), Train (0.041), Bicycle (0), etc.
- Energy: Electricity (0.475), Natural Gas (0.185), Heating Oil (0.267)
- Food: Beef (27.0), Chicken (4.2), Vegetables (0.4), etc.
- Shopping: New Clothing (5.5), Electronics (150.0), Books (1.0), etc.

#### Badges
- Eco Starter (1 activity logged)
- Week Warrior (7 consecutive days)
- Green Champion (50kg CO₂ saved)
- Carbon Crusher (100kg CO₂ saved)
- Eco Master (30 consecutive days)
- Planet Hero (500kg CO₂ saved)

## Pages

### 1. Landing Page (`/`)
- Hero section with call-to-action
- Feature showcase (3 cards)
- How it works (4-step process)
- Statistics and social proof
- Final CTA section
- **No sidebar** - standalone marketing page

### 2. Dashboard (`/dashboard`)
- 4 stat cards: Today, Week, Month, Reduction %
- Line chart showing emissions trend over time
- Pie chart for category breakdown
- Category details with progress bars
- Recent activities list
- Time range toggle (Day/Week/Month)

### 3. Log Activity (`/log`)
- Tabbed interface for 4 categories
- Activity type selector with conversion factors
- Amount input with unit display
- Optional description textarea
- Real-time CO₂ calculator (sticky sidebar)
- Impact comparison feedback

### 4. Insights (`/insights`)
- Personalized recommendation cards (8 templates)
- Priority indicators (high/medium/low)
- Potential CO₂ savings displayed
- Achievement badge gallery with progress tracking
- Comparison section (user vs. average)

### 5. Profile (`/profile`)
- Account statistics (activities, CO₂, days active)
- CSV export functionality
- Monthly report generation
- Account information display

## Design System

### Colors (Eco Theme)
- **Primary:** Green (#34D399 / hsl(142, 76%, 36%))
- **Background:** White (light) / Dark gray (dark)
- **Card:** Very light gray (light) / Darker gray (dark)
- **Muted:** Subtle green-gray tones
- **Charts:** Green, Blue, Purple, Yellow, Orange

### Typography
- **Font Family:** Inter (imported from Google Fonts)
- **Sizes:** text-xs to text-6xl with proper hierarchy
- **Weights:** 300-800 range for different emphasis levels

### Spacing
- Consistent padding: p-4, p-6, p-8
- Gap spacing: gap-4, gap-6, gap-8
- Container max-width: max-w-7xl

### Components
- All interactive elements have proper `data-testid` attributes
- Hover states with `hover-elevate` utility class
- Responsive design with mobile-first approach
- Proper loading and empty states throughout

## API Endpoints (To Be Implemented)

### Activities
- `GET /api/activities` - Get all activities with optional filters
- `POST /api/activities` - Create new activity
- `GET /api/activities/:id` - Get single activity
- `DELETE /api/activities/:id` - Delete activity

### Statistics
- `GET /api/stats` - Get user statistics (daily/weekly/monthly)
- `GET /api/stats/category` - Get category breakdown
- `GET /api/stats/trend` - Get trend data for charts

### Insights
- `GET /api/insights` - Get personalized recommendations
- `GET /api/badges` - Get badge progress

### Export
- `GET /api/export/csv` - Export activities as CSV

## Storage Interface

```typescript
interface IStorage {
  // Activities
  getActivities(): Promise<Activity[]>;
  getActivity(id: string): Promise<Activity | undefined>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  deleteActivity(id: string): Promise<void>;
  
  // Statistics
  getStats(timeRange: "day" | "week" | "month"): Promise<UserStats>;
  getCategoryBreakdown(): Promise<CategoryBreakdown>;
  
  // Badges
  getBadgeProgress(): Promise<Badge[]>;
}
```

## User Preferences
- Theme preference stored in localStorage
- Automatic dark mode support with class-based toggling

## Recent Changes
**2024-10-28:** 
- Created complete data schema and TypeScript interfaces
- Built all frontend pages with exceptional visual quality
- Implemented eco-themed design system with Tailwind CSS
- Added responsive sidebar navigation with theme toggle
- Created reusable components (StatCard, badge cards, etc.)
- Integrated Recharts for data visualization
- Set up proper routing with Wouter
- Added SEO meta tags and Open Graph tags

## Development Notes
- Using in-memory storage (no database) for MVP
- All forms use Shadcn's react-hook-form integration
- TanStack Query v5 for data fetching (object form only)
- Custom elevation utilities (hover-elevate, active-elevate-2)
- Proper TypeScript typing throughout
- No mock data in final implementation - will use real backend data

## Testing Strategy
- Will use Playwright for end-to-end testing after backend integration
- Focus on critical user journeys: landing → dashboard → log activity → view insights
- Test responsive design across breakpoints
- Verify chart interactions and data visualization
- Validate form submissions and error handling
