# Design Guidelines: Figma AI No-Code Platform

## Design Approach

**Selected Approach**: Reference-Based with Design System Foundation

**Primary References**:
- **Figma**: Clean, tool-focused interface with emphasis on canvas and precision
- **Linear**: Modern typography, excellent hierarchy, minimal chrome
- **Webflow**: Visual builder patterns, component organization
- **Notion**: Information density with breathing room

**Justification**: This is a creator tool requiring visual sophistication to inspire confidence while maintaining productivity-focused clarity. The platform showcases design capabilities, so the interface itself must demonstrate exceptional design quality.

---

## Core Design Elements

### A. Typography

**Font Stack**: Inter (via Google Fonts CDN)
- **Display/Hero**: 48px/56px, Weight 700, tight letter-spacing (-0.02em)
- **H1 Headings**: 32px/40px, Weight 600
- **H2 Headings**: 24px/32px, Weight 600
- **H3 Headings**: 18px/24px, Weight 600
- **Body Large**: 16px/24px, Weight 400
- **Body Default**: 14px/20px, Weight 400
- **Body Small**: 12px/16px, Weight 400
- **Labels/Meta**: 11px/16px, Weight 500, uppercase tracking (0.05em)

**Hierarchy Rules**:
- Page titles use H1 with generous top margin
- Section headers use H2 with medium weight
- Card titles use H3
- Metadata/timestamps use Small with medium weight

### B. Layout System

**Spacing Primitives**: Tailwind units of **2, 4, 6, 8, 12, 16, 24**

**Common Patterns**:
- Component padding: `p-4` or `p-6`
- Section spacing: `py-12` (mobile), `py-16` or `py-24` (desktop)
- Card gaps: `gap-4` or `gap-6`
- Element margins: `mb-2`, `mb-4`, `mb-8`
- Page containers: `max-w-7xl mx-auto px-6`

**Grid System**:
- Dashboard layouts: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with `gap-6`
- Project cards: `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3`
- Feature showcases: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Sidebar + content: Fixed sidebar `w-64`, main content `flex-1`

---

## C. Component Library

### Navigation & Chrome

**Top Navigation Bar**:
- Fixed height: `h-16`
- Logo left, main nav center, user actions right
- Links with `px-4 py-2` hover states
- Subtle bottom border for depth

**Sidebar Navigation** (Dashboard):
- Width: `w-64`, fixed position
- Section groups with `mb-6` spacing
- Active state with left accent border `border-l-4`
- Icons from Heroicons (outline style, 20px)

### Dashboard Components

**Project Cards**:
- Aspect ratio 16:9 preview thumbnail at top
- Title (H3) + metadata (timestamps, status badge)
- Action buttons bottom right: Edit, Export, Delete icons
- Hover: subtle elevation with `shadow-lg` transition

**Stats Overview**:
- 4-column grid on desktop, 1-column mobile
- Large number (32px, Weight 700) above label
- Icon accent top-left of each stat card
- Padding: `p-6`

**Asset Gallery**:
- Masonry-style grid for generated images
- Lazy-loaded thumbnails with loading skeletons
- Lightbox modal on click
- Metadata overlay on hover: dimensions, date, prompt

### Builder Interface

**Canvas Area**:
- Full viewport height `min-h-screen`
- Toolbar across top: `h-12` with tool icons
- Properties panel right: `w-80` fixed, scrollable
- Layer tree left: `w-64` collapsible

**Component Palette**:
- Categorized sections (Layout, Typography, Media, Forms)
- Drag handles on component tiles
- Visual previews, not just names
- Search/filter bar at top

### Forms & Inputs

**Form Layout**:
- Vertical stack with `space-y-6`
- Labels above inputs (Weight 500, 14px)
- Helper text below: `text-sm` muted
- Full-width inputs on mobile, constrained `max-w-md` on desktop

**Input Fields**:
- Height: `h-12` for text inputs, `h-10` for smaller variants
- Padding: `px-4`
- Border radius: `rounded-lg`
- Focus: prominent ring effect `ring-2`

**Buttons**:
- Primary: Height `h-12`, padding `px-6`, rounded `rounded-lg`, Weight 600
- Secondary: Same dimensions, different treatment
- Icon buttons: Square `w-10 h-10`, icon only
- Button groups: Connected with shared borders

### Data Display

**Tables**:
- Sticky header row
- Row hover states for interactivity
- Right-aligned numeric columns
- Actions column fixed right
- Responsive: Card layout on mobile

**Status Badges**:
- Inline with `inline-flex items-center`
- Padding: `px-3 py-1`
- Small text: `text-xs`, Weight 600, uppercase
- Rounded: `rounded-full`
- Icon prefix optional

**Timeline/Activity Feed**:
- Left border visual thread connecting items
- Avatar/icon left, content right
- Timestamps in metadata style
- Grouped by date with date headers

### Modals & Overlays

**Modal Dialogs**:
- Max width: `max-w-2xl` centered
- Padding: `p-6` or `p-8`
- Header with title + close button
- Footer with action buttons right-aligned
- Backdrop overlay with blur

**Dropdown Menus**:
- Minimal padding: `py-1`
- Items: `px-4 py-2` with hover
- Dividers between logical groups
- Icons left-aligned with text

---

## Images

**Hero Section** (Marketing/Landing):
- Full-width hero with illustration/screenshot demonstrating the platform
- Image: High-quality mockup showing Figma integration or AI-generated design
- Placement: Top of homepage, 60-80vh height
- Overlay: Gradient overlay for text readability
- CTA buttons with blurred backgrounds for contrast

**Dashboard/App Screenshots**:
- Project preview thumbnails: 16:9 aspect ratio
- Generated assets gallery: Variable sizes, masonry layout
- Tutorial/onboarding: Contextual screenshots showing features in use

**Figma Frame Previews**:
- Embedded iframe or static renders of Figma files
- Placement: Project detail pages, export previews
- Border/shadow for definition

---

## Layout Patterns

**Marketing Pages**:
- Hero: Large headline + subheadline + dual CTAs + hero image
- Features: 3-column grid showcasing capabilities with icons
- How It Works: Step-by-step vertical timeline with visuals
- Integrations: Logo cloud of supported platforms (Bubble, FlutterFlow, etc.)
- Testimonials/Social Proof: 2-column cards with user feedback
- CTA Section: Centered with supporting text + primary action
- Footer: Multi-column with links, newsletter signup, social icons

**Dashboard Layout**:
- Persistent sidebar navigation
- Page header with breadcrumbs + page actions
- Content area with grid of cards or table
- Empty states with illustrations + onboarding prompts

**Project Builder**:
- Three-panel layout: Layers (left) + Canvas (center) + Properties (right)
- Collapsible panels to maximize canvas space
- Bottom toolbar for view controls and zoom

---

## Accessibility & Polish

- All interactive elements minimum `44px` touch target
- Form inputs with associated labels (for attribute)
- Icon-only buttons include aria-labels
- Skip navigation links for keyboard users
- Loading states: Skeleton screens, not spinners
- Error states: Inline validation with clear messaging
- Focus indicators: Visible keyboard navigation rings

---

## Key Principles

1. **Clarity Over Decoration**: Information architecture prioritizes discoverability
2. **Generous Whitespace**: Breathing room enhances focus on content
3. **Consistent Patterns**: Repeated UI patterns build familiarity
4. **Progressive Disclosure**: Complex features revealed as needed
5. **Visual Hierarchy**: Size, weight, and spacing guide attention decisively