# Supplier Selection System - Design Guidelines

## Design Approach
**System-Based Approach**: Professional data analytics platform inspired by Linear's clean interfaces and modern SaaS dashboard patterns. Focus on clarity, data visualization, and efficient workflows.

## Core Design Principles
- Clean, professional, data-focused aesthetic
- Emphasize information hierarchy and readability
- Streamlined user flows for supplier evaluation
- Trust-building through visual polish

## Typography
**Font Family**: Inter (via Google Fonts CDN)
- Headings: 600 weight, sizes: text-3xl (hero titles), text-2xl (page headers), text-xl (section headers)
- Body: 400 weight, text-base for content, text-sm for table data and metadata
- Labels: 500 weight, text-sm for form labels and UI controls

## Layout System
**Spacing Scale**: Tailwind units 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: space-y-6 to space-y-8
- Container: max-w-7xl mx-auto px-4 for main content areas

## Color Treatment
Primary Blue (#007BFF) for CTAs, links, active states
Grey (#6B7280) for secondary text, borders
White backgrounds with subtle grey (#F9FAFB) for cards/tables
Use color sparingly - let data and content breathe

## Component Library

**Navigation Bar**
- Fixed top navigation with white background, subtle shadow
- Logo/title left-aligned, navigation links center, user menu right
- Links: Home, Dashboard, Analytics, Report, Logout
- Height: h-16, horizontal padding px-6

**Cards**
- White background with rounded corners (rounded-lg)
- Soft shadow (shadow-sm, shadow-md on hover)
- Padding: p-6 to p-8
- Use for supplier entries, analytics results, top performers

**Tables**
- Clean striped rows (alternate row grey background #F9FAFB)
- Header row with semi-bold text, grey background
- Cell padding: px-4 py-3
- Columns: Supplier Name, Cost, Quality, Delivery Time, Reliability, Rating
- Action buttons in final column (View, Edit, Delete icons)

**Forms**
- Input fields: rounded-md border, focus:ring-2 ring-blue-500
- Field spacing: space-y-4
- Labels above inputs, help text below in grey
- Error states: red border, red helper text

**Buttons**
- Primary: Blue background, white text, rounded-md, px-6 py-2.5
- Secondary: White background, blue border, blue text
- Icon buttons: Square, rounded, grey hover background
- Disabled: Reduced opacity (opacity-50)

**Data Visualization**
- Bar charts using Chart.js for supplier rankings
- Color palette: Blue shades for bars, grey gridlines
- Chart container: white card with padding, height ~400px
- Clear axis labels and legends

## Page-Specific Guidelines

**Home/Landing Page**
- Hero section: h-screen with centered content
- Large heading (text-5xl) + subtitle
- Two prominent CTAs: "Login" (primary blue) and "Register" (secondary)
- Brief 3-column feature grid below hero showcasing: Data Analytics, Supplier Ranking, Report Generation
- Use a large abstract data visualization or dashboard screenshot as hero background image with blue overlay (opacity-10)

**Login/Register Page**
- Centered card (max-w-md) on clean background
- Form fields with icon prefixes (user icon, lock icon)
- "Remember me" checkbox, "Forgot password?" link
- Social divider option (future enhancement)
- Minimum h-screen with vertical centering

**Dashboard Page**
- Page header with title + "Add Supplier" button (top right)
- Search/filter bar below header: search input + dropdown filters (Cost range, Quality rating)
- Supplier table as primary content
- CSV upload button with drag-drop zone modal
- Pagination controls if >20 suppliers

**Analytics Page**
- Two-column layout (lg:grid-cols-2)
- Left: Criteria weight controls (sliders or input fields for Quality, Reliability, Delivery, Cost percentages)
- Right: Real-time bar chart updating with supplier rankings
- "Export Results" button below chart
- Top 3 suppliers highlighted in summary cards above chart

**Report Page**
- Clean report layout with header section (report title, date generated)
- Top 3 suppliers displayed as large cards with scores, ranking badges
- Detailed metrics table below
- "Download PDF" button (primary CTA)
- Print-optimized layout

## Images
**Hero Image**: Abstract data visualization or analytics dashboard screenshot (1920x1080), placed as background with blue overlay for Home page
**Dashboard Mockups**: Optional screenshots in feature sections showing platform capabilities
**Icons**: Use Heroicons (outline style) via CDN for UI elements - no custom SVGs

## Interactions & States
- Hover states: Subtle shadow increase on cards, opacity change on buttons
- Loading states: Spinner for data fetching, skeleton screens for tables
- Success/error toasts: Top-right corner notifications
- Smooth transitions: transition-all duration-200

This design creates a professional, data-focused platform that balances visual appeal with functional clarity for supplier evaluation workflows.