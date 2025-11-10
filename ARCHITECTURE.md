# Architecture and Design Decisions

## Component Hierarchy

```
App
├── ReelFeed
│   ├── ReelFeedCard (repeated for each reel)
│   │   ├── LayerIndicator
│   │   └── PreviewOverlay (conditional)
│   └── ReelViewer (conditional)
```

## Component Responsibilities

### App.tsx
- Root component
- Provides the application shell with header and main content area
- Sets up the styling context

### ReelFeed.tsx
- Manages feed state (selected reel)
- Handles switching between feed view and reel viewer
- Maps mock data to ReelFeedCard components
- Renders conditional display: either feed grid or full-screen viewer

### ReelFeedCard.tsx
- Individual reel tile component
- Manages long-press state and detection
- Renders the tile with LayerIndicator
- Conditionally renders PreviewOverlay
- Handles tap/click to open reel viewer
- Uses 400ms threshold for long-press detection

### LayerIndicator.tsx
- Pure presentational component
- Displays 1-3 dots based on layer count
- Positioned on the right edge of the tile

### PreviewOverlay.tsx
- Full-viewport modal overlay
- Shows stacked layers with blur effect
- Displays layer count badge
- Handles click-outside dismissal
- Uses CSS transforms for stacked visual effect
- Applies backdrop-filter for blur effect

### ReelViewer.tsx
- Full-screen immersive viewer
- Manages current layer index state
- Handles multiple interaction methods:
  - Click/tap (left/right sides)
  - Swipe (up/down)
  - Keyboard (arrow keys, Escape)
- Displays current layer image and metadata
- Shows navigation hints for available directions
- Includes close button

## State Management

### ReelFeed State
- `selectedReelId`: Currently selected reel for full-screen viewing
- Simple state lift for viewer activation

### ReelFeedCard State
- `showPreview`: Whether preview overlay is visible
- Uses ref for long-press timer management

### ReelViewer State
- `currentLayerIndex`: Index of the currently displayed layer
- Simple counter-based state for navigation

## Interaction Flows

### Opening Preview
1. User pointer down on feed card
2. 400ms timeout starts
3. If no pointer up before 400ms, preview shows
4. Preview state set to true

### Closing Preview
1. User releases pointer or taps outside
2. Preview state set to false

### Opening Reel Viewer
1. User taps on feed card
2. ReelFeed receives tap event
3. selectedReelId set to reel ID
4. ReelFeed conditionally renders ReelViewer instead of grid

### Navigation in Viewer
1. Tap left side → previous layer
2. Tap right side → next layer
3. Swipe up → next layer
4. Swipe down → previous layer
5. Arrow keys → previous/next
6. Escape → close

## Styling Approach

### CSS Architecture
- **Global Styles** (index.css): Base typography and layout
- **Component Styles**: Modular CSS files per component
- **Mobile-First**: Base styles for mobile, media queries for larger screens
- **Design System**: Consistent spacing (0.25rem units), colors, timing

### Responsive Breakpoints
- Mobile: ≤480px (2-column grid)
- Tablet: ≥768px (3-column grid)

### Animation Strategy
- Use CSS keyframes for smooth transitions
- GPU-accelerated transforms (translate, scale)
- Backdrop-filter for blur effects
- Subtle opacity transitions

## Event Handling

### Touch Events
- `onPointerDown`: Start long-press timer
- `onPointerUp`: Clear timer if pressed < 400ms
- `onPointerCancel`: Clean up if interaction cancelled
- `onTouchStart/End`: Capture swipe gestures

### Click Events
- Direct tap handling with position detection (left/right)
- Click outside detection for modal dismissal

### Keyboard Events
- Attached to window during viewer mount
- Detached on unmount for cleanup
- Supports Arrow keys and Escape

## Performance Optimizations

### React Optimizations
- Functional components with hooks
- `useCallback` for stable function references
- `useRef` for non-reactive values (timers, DOM refs)
- Memoization opportunities for component re-renders

### CSS Optimizations
- Use `transform` and `opacity` for animations (GPU-accelerated)
- Avoid animating width/height changes
- Use `will-change` sparingly for performance hints
- Efficient selectors without deep nesting

### Image Loading
- Placeholder images from external URL
- Native browser lazy loading support
- Image dimensions set to prevent layout shift

## Type Safety

### TypeScript Usage
- Strong typing for all props and state
- Interface definitions for data structures
- Strict mode enabled for safety
- No `any` types used

### Mock Data
- Type-safe mock data matching interfaces
- Consistent data structure across all reels

## Browser Compatibility

### Modern Features Used
- ES2020 target
- CSS Grid and Flexbox
- Pointer events API (with fallback to mouse/touch)
- CSS backdrop-filter (with vendor prefixes)
- Touch events

### Fallbacks
- Touch event listeners alongside pointer events
- Gradient backgrounds as fallback for solid colors
- Box-shadow for depth when blur not supported

## Future Architecture Improvements

1. **State Management**: Consider Redux/Zustand for complex state
2. **Component Library**: Extract reusable UI components
3. **Image Optimization**: Add image preprocessing pipeline
4. **Lazy Loading**: Implement virtual scrolling for large feeds
5. **Caching**: Add service worker for offline support
6. **Analytics**: Track user interactions
7. **Testing**: Add unit and E2E tests
8. **Accessibility**: Enhance ARIA labels and keyboard navigation
