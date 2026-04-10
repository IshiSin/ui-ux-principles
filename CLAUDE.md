# UI/UX Design Principles Learning Site — CLAUDE.md

## Project Overview
An interactive, visual-first web app teaching core UI/UX design principles to beginners. Users learn by manipulating elements, comparing good vs bad designs, walking through user flows, and exploring annotated breakdowns of famous interfaces. No quizzes, no long theory.

## Tech Stack
- React (hooks and functional components **only** — no class components)
- Tailwind CSS for styling
- Framer Motion for animations and transitions
- React Router for navigation
- Lucide React for icons
- Zustand for state (progress tracking, theme)
- No backend — fully client-side
- localStorage for progress persistence

## Design System

### Theme & Colors (CSS custom properties)
```css
--bg-primary: #0A0A0F      /* dark, not pure black */
--bg-card: #14141B
--bg-card-hover: #1A1A24
--text-primary: #F0F0F5
--text-secondary: #8888A0
--accent-start: #6366F1    /* blue-purple gradient */
--accent-end: #8B5CF6
--success: #22C55E
--warning: #F59E0B
--error: #EF4444
--border: #2A2A35
```

- Dark theme default — use `--bg-primary` (#0A0A0F), never pure `#000`
- Accent gradient: `#6366F1` → `#8B5CF6`
- Subtle grid/dot pattern background for texture
- Glass-morphism cards: `backdrop-blur` + semi-transparent backgrounds

### Typography
- Font: Inter or system font stack
- Headings: large, bold, high contrast
- Body: 16–18px comfortable reading size
- All type scales via CSS custom properties

### Spacing & Layout
- Content max-width: ~900px
- Sidebar: 260px, collapsible
- Generous whitespace everywhere (practice what we preach)
- All spacing via CSS custom properties

### Animation Rules
- Page transitions: smooth crossfade or slide (~300ms) via Framer Motion
- Playground interactions: real-time, no perceptible lag
- Hover states: every interactive element gets subtle scale, glow, or color shift
- Scroll animations: content fades/slides in on scroll
- Good↔Bad toggles: satisfying morph or crossfade — never hard swap
- Draggable items: use `grab`/`grabbing` cursors
- Keep animations subtle and purposeful — never distracting

## File Structure
```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   └── PageTransition.jsx
│   ├── shared/
│   │   ├── GoodBadToggle.jsx
│   │   ├── InteractiveSlider.jsx
│   │   ├── AnnotationOverlay.jsx
│   │   ├── PrincipleTag.jsx
│   │   ├── SpotlightCard.jsx
│   │   ├── ChapterLayout.jsx
│   │   ├── FlowStep.jsx
│   │   └── TogglePanel.jsx
│   ├── chapters/
│   │   ├── Hierarchy.jsx
│   │   ├── Contrast.jsx
│   │   ├── Alignment.jsx
│   │   ├── Proximity.jsx
│   │   ├── Repetition.jsx
│   │   ├── WhiteSpace.jsx
│   │   ├── ColorTheory.jsx
│   │   ├── Typography.jsx
│   │   ├── VisualFeedback.jsx
│   │   └── GestaltPrinciples.jsx
│   ├── flowlab/
│   │   ├── OnboardingFlow.jsx
│   │   ├── CheckoutFlow.jsx
│   │   ├── SearchFlow.jsx
│   │   └── ErrorRecoveryFlow.jsx
│   └── casestudies/
│       ├── GoogleSearch.jsx
│       ├── Spotify.jsx
│       ├── Airbnb.jsx
│       ├── WhatsApp.jsx
│       └── ZomatoSwiggy.jsx
├── pages/
│   ├── ChapterPage.jsx
│   ├── FlowLabPage.jsx
│   ├── CaseStudyPage.jsx
│   └── PrincipleMapPage.jsx
├── store/
│   └── useProgress.js
├── data/
│   └── chapters.js
├── App.jsx
└── index.css
```

## Chapter Template — Every Chapter Follows This Exactly
1. **Hero Statement** — One bold sentence defining the principle. Big type, centered, high impact.
2. **Interactive Playground** — User manipulates UI elements and sees the principle work/break in real-time.
3. **Good vs Bad Panel** — Side-by-side or toggle using the shared `GoodBadToggle` component.
4. **Real-World Spotlight** — Annotated mock of a famous app using `AnnotationOverlay` — hover/tap zones reveal callouts.
5. **One-Liner Takeaway** — Memorable summary at the bottom.

Use `ChapterLayout` as the wrapper enforcing this structure.

## Shared Components — Reuse These, Don't Reinvent
| Component | Purpose |
|---|---|
| `GoodBadToggle` | Morphs between good/bad UI versions |
| `InteractiveSlider` | Styled range input with label, value, optional sweet-spot zone |
| `AnnotationOverlay` | Hoverable/tappable annotation zones on mock UIs |
| `PrincipleTag` | Clickable badge linking to a chapter |
| `SpotlightCard` | Container for real-world examples with annotation support |
| `ChapterLayout` | Wrapper enforcing the 5-section chapter structure |
| `FlowStep` | Animated step for Flow Lab walkthroughs |
| `TogglePanel` | Floating side panel with pattern toggles (Flow Lab) |

## Navigation
- Left sidebar (collapsible on mobile) with sections: Principles, Flow Lab, Case Studies, Principle Map
- Top bar: current section title + visual progress indicator
- Fully non-linear — user can jump anywhere
- Sidebar shows subtle "visited" indicators per section (no scores, no gamification)

## Responsive Behavior
- **Desktop**: Full sidebar, full playground interactivity
- **Tablet**: Collapsible sidebar, adapted but still interactive playgrounds
- **Mobile**: Bottom tab navigation, simplified playgrounds (sliders work; drag-heavy interactions get tap alternatives). Must feel great, not just functional.

## Build Priority Order
Build in this sequence so the app is functional and impressive at every stage:
1. App shell — Sidebar, routing, dark theme, basic page transitions
2. Shared components — ChapterLayout, GoodBadToggle, InteractiveSlider, AnnotationOverlay
3. Chapter 1: Hierarchy — Full chapter with all 5 sections (this is the template)
4. Chapter 6: White Space — Slider-based, quick win to validate the pattern
5. Case Study: Google Search — First annotated walkthrough
6. Flow Lab: Onboarding — First flow exercise with toggle panel
7. Remaining chapters — One by one, reusing established patterns
8. Remaining case studies and flows
9. Principle Map — Visual node graph overview
10. Polish — Animations, transitions, mobile, progress tracking

## Code Conventions
- Functional components with hooks only — no class components
- Playground components: self-contained and independently testable
- CSS custom properties for **all** theming — no hardcoded color values
- Lazy-load chapters with `React.lazy` + `Suspense`
- Keep bundle lean — don't import heavy libraries for simple animations
- Mock interfaces in case studies must be real HTML/CSS components, not images — makes them interactive and annotatable
- All interactive elements must have hover states (scale, glow, or color shift)
