# Mobile Reels Viewer

A mobile-first React/TypeScript application featuring a vertically-scrolling Reels viewer with multi-layer navigation support.

## Features

### Feed View
- **Grid Layout**: Mobile-optimized 2-column layout for Reels tiles
- **Blank Tiles**: Minimalist design with placeholder tiles
- **Layer Indicator**: Vertical dots on the right edge (1–3 dots) indicating the number of layers per Reel
- **Tap to Enter**: Tappable tiles to enter the full-screen Reel viewer

### Long-Press Preview
- **Long-Press Detection**: Hold for 400ms on a tile to trigger preview
- **Blurred Stack Preview**: Shows all layers of the Reel stacked vertically
- **Semi-Transparent Overlay**: Layers appear blurred to indicate preview mode
- **Smart Dismissal**: Release or tap outside to close the preview

### Reel Viewer
- **Full-Screen Display**: Immersive single-layer viewing experience
- **Multi-Layer Navigation**:
  - Tap left/right sides of the screen to navigate
  - Swipe up to move to the next layer
  - Swipe down to move to the previous layer
  - Keyboard navigation: Arrow Up/Down keys
  - Press Escape to close
- **Layer Indicator**: Shows current layer and total layers (e.g., "1 / 3")
- **Metadata Display**:
  - Username of the content creator
  - Caption/description text
  - Like count
- **Navigation Hints**: Subtle visual hints for available navigation directions

### Mock Data
- **10 Sample Reels** with varying layer counts (1–3 layers)
- **Diverse Content**: Different usernames, captions, and like counts
- **Placeholder Images**: Color-coded placeholder images for visual distinction

## Project Structure

```
src/
├── components/
│   ├── ReelFeed.tsx          # Feed grid component
│   ├── ReelFeedCard.tsx      # Individual reel tile with preview
│   ├── LayerIndicator.tsx    # Vertical dot indicator
│   ├── PreviewOverlay.tsx    # Long-press preview modal
│   └── ReelViewer.tsx        # Full-screen viewer
├── data/
│   └── mockReels.ts          # Mock data and type definitions
├── styles/
│   ├── index.css             # Global styles
│   ├── App.css               # App layout
│   ├── ReelFeed.css          # Feed grid styles
│   ├── ReelFeedCard.css      # Card styles
│   ├── LayerIndicator.css    # Indicator styles
│   ├── PreviewOverlay.css    # Preview modal styles
│   └── ReelViewer.css        # Viewer styles
├── App.tsx                   # Main app component
└── main.tsx                  # Entry point
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the development server at http://localhost:5173

### Build

```bash
npm run build
```

Compiles TypeScript and bundles the application for production in the `dist` directory.

### Type Checking

```bash
npm run type-check
```

Checks for TypeScript type errors without emitting files.

### Linting

```bash
npm run lint
```

Runs ESLint to check code quality.

## Data Types

### ReelLayer
```typescript
interface ReelLayer {
  id: string;
  username: string;
  caption: string;
  likes: number;
  content: string; // Image URL
}
```

### Reel
```typescript
interface Reel {
  id: string;
  layers: ReelLayer[];
}
```

## Browser Support

- Modern browsers with ES2020 support
- Touch and pointer events support for mobile interactions
- CSS Grid and Flexbox support

## Responsive Design

- **Mobile** (≤480px): 2-column grid, compact spacing
- **Tablet** (≥768px): 3-column grid, larger tiles

## Interaction Model

### Tap
- **Left side of Reel Viewer**: Navigate to previous layer
- **Right side of Reel Viewer**: Navigate to next layer
- **Reel Feed Card**: Open Reel viewer
- **Close button**: Close Reel viewer

### Swipe
- **Up on Reel Viewer**: Move to next layer
- **Down on Reel Viewer**: Move to previous layer

### Long Press
- **Hold for 400ms**: Show blurred multi-layer preview

### Keyboard (when Reel Viewer is open)
- **Arrow Up**: Previous layer
- **Arrow Down**: Next layer
- **Escape**: Close viewer

## Performance

- Optimized CSS animations with GPU acceleration
- Efficient re-renders using React hooks
- Lazy image loading with native browser optimization
- Smooth touch interactions with minimal jank

## Accessibility

- Semantic HTML structure
- Clear visual feedback for interactive elements
- Keyboard navigation support
- Touch-friendly hit targets (minimum 40x40px)

## Future Enhancements

- Add swipe-to-dismiss for Reel viewer
- Implement image preloading for smoother transitions
- Add double-tap to like functionality
- Support for video content
- Comment system
- Share functionality
- Search and filter by creator
