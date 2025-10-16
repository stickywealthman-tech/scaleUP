# ScaleUp HQ - Design Guidelines

## Design Approach
**Reference-Based**: Inspired by Basecamp's clean, intuitive project management interface with organized workspace design and straightforward navigation patterns.

## Core Design Principles
1. **Sky-Blue Identity**: Vibrant sky-blue branding (#00BFFF) as the primary visual anchor
2. **Playful Professionalism**: Cloud animations and smooth transitions create an approachable yet professional atmosphere
3. **Clarity First**: Clean layouts with clear information hierarchy and intuitive navigation
4. **Smooth Interactions**: Fluid animations and transitions throughout the interface

## Color Palette

**Primary Colors:**
- Sky Blue: #00BFFF (primary brand color, CTAs, active states)
- Light Blue: #E6F3FF (backgrounds, highlights, hover states)
- White: #FFFFFF (content areas, cards, panels)

**Text Colors:**
- Dark Grey: #333333 (primary text)
- Medium Grey: #666666 (secondary text)
- Light Grey: #999999 (tertiary text, placeholders)

**Shadows:**
- Light Shadow: #00000010 (card elevations, subtle depth)

## Typography

**Font Families:**
- Primary: Inter (body text, UI elements)
- Accent: Poppins (headings, navigation, emphasis)

**Scale:**
- Hero/H1: 2.5rem (40px), Poppins Bold
- H2: 2rem (32px), Poppins SemiBold
- H3: 1.5rem (24px), Poppins Medium
- Body: 1rem (16px), Inter Regular
- Small: 0.875rem (14px), Inter Regular
- Tiny: 0.75rem (12px), Inter Regular

## Layout System

**Spacing Primitives:**
- Base unit: 8px
- Common spacing: 8px (2), 16px (4), 24px (6), 32px (8), 48px (12)
- Consistent padding: 16px default for cards and sections
- Border radius: 8px for all UI elements

**Dashboard Layout:**
- Two-column structure: Fixed left sidebar + fluid content area
- Sidebar width: 240px (desktop), collapsible on mobile
- Content area: Full remaining width with max-width constraints
- Responsive breakpoints: Mobile (<768px), Tablet (768px-1024px), Desktop (>1024px)

## Component Specifications

### Landing Page
- **Hero Section**: Full-height animated background with floating clouds (CSS keyframes)
- **Logo Animation**: "ScaleUp HQ" text with smooth fade-in and scale animation
- **Sign-in Form**: Centered card with rounded corners, light shadow, sky-blue submit button
- **Background**: Gradient from light blue to white with animated cloud SVGs moving horizontally

### Dashboard Navigation
- **Sidebar**: Fixed position, white background, subtle shadow
- **Nav Items**: 
  - Icons (Heroicons) + Labels
  - Active state: Sky-blue background (#00BFFF) with white text
  - Hover state: Light blue background (#E6F3FF)
  - Smooth transitions (200ms ease)

### Content Sections

**Dashboard Overview:**
- Grid of stat cards (2-4 columns responsive)
- Recent activity feed
- Quick action buttons

**Projects Section:**
- Card grid layout (2-3 columns)
- Each card: Project name, progress bar (sky-blue), team avatars, due date
- Create project button: Fixed bottom-right or top-right corner

**Tasks Section:**
- Kanban board layout (To Do, In Progress, Done columns)
- Draggable task cards with shadows
- Color-coded priority indicators

**Chatroom:**
- Message thread with alternating bubble styles
- Sender avatars (left-aligned)
- Input field at bottom with send button
- Timestamp in light grey

**Files Section:**
- Grid/list toggle view
- File cards with icons, names, sizes, upload dates
- Upload button prominently placed
- Drag-and-drop zone with dashed border

**Team Section:**
- Team member cards in grid layout
- Avatar, name, role, contact button
- Consistent card styling with hover lift effect

## Animations & Interactions

**Page Transitions:**
- Content fade-in when switching sections (300ms ease-in-out)
- Smooth sidebar collapse/expand (250ms)

**Cloud Animations:**
- Multiple cloud SVGs at different layers
- Horizontal movement at varying speeds (30-60s durations)
- Subtle opacity variations for depth

**Micro-interactions:**
- Button hover: Slight lift (2px) + shadow increase
- Card hover: Lift effect (4px) + enhanced shadow
- Input focus: Sky-blue border glow
- Transitions: 200-300ms ease timing

## Responsive Design

**Mobile (<768px):**
- Sidebar becomes overlay with hamburger toggle
- Single-column layouts for all grids
- Full-width buttons and forms
- Reduced padding (8px instead of 16px)

**Tablet (768px-1024px):**
- Two-column grids where appropriate
- Sidebar remains visible but narrower
- Comfortable touch targets (44px minimum)

**Desktop (>1024px):**
- Full multi-column layouts
- Fixed sidebar navigation
- Optimal reading widths (max-width: 1200px for content)

## Images

**Landing Page Hero:**
- Background: Animated cloud graphics (SVG) on gradient background
- No photographic hero image - illustration-based approach

**Dashboard Content:**
- Team member avatars: Circular, 40px diameter
- Project thumbnails: Optional, 16:9 aspect ratio if used
- File type icons: Standard document icons from icon library