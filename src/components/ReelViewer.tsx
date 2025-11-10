import React, { useState, useRef, useEffect } from 'react';
import { Reel } from '../data/mockReels';
import '../styles/ReelViewer.css';

interface ReelViewerProps {
  reel: Reel;
  onClose: () => void;
}

const ReelViewer: React.FC<ReelViewerProps> = ({ reel, onClose }) => {
  const [currentLayerIndex, setCurrentLayerIndex] = useState(0);
  const touchStartRef = useRef<{ y: number } | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);

  const currentLayer = reel.layers[currentLayerIndex];
  const totalLayers = reel.layers.length;

  const navigateToNextLayer = React.useCallback(() => {
    setCurrentLayerIndex(prevIndex => {
      if (prevIndex < totalLayers - 1) {
        return prevIndex + 1;
      }
      return prevIndex;
    });
  }, [totalLayers]);

  const navigateToPreviousLayer = React.useCallback(() => {
    setCurrentLayerIndex(prevIndex => {
      if (prevIndex > 0) {
        return prevIndex - 1;
      }
      return prevIndex;
    });
  }, []);

  const handleTap = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!viewerRef.current) return;

    const rect = viewerRef.current.getBoundingClientRect();
    const tapX = event.clientX - rect.left;
    const midpoint = rect.width / 2;

    if (tapX < midpoint) {
      navigateToPreviousLayer();
    } else {
      navigateToNextLayer();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartRef.current = {
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;

    const touchEndY = e.changedTouches[0].clientY;
    const swipeDistance = touchStartRef.current.y - touchEndY;
    const swipeThreshold = 50;

    if (swipeDistance > swipeThreshold) {
      // Swipe up - next layer
      navigateToNextLayer();
    } else if (swipeDistance < -swipeThreshold) {
      // Swipe down - previous layer
      navigateToPreviousLayer();
    }

    touchStartRef.current = null;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowUp') {
        navigateToPreviousLayer();
      } else if (e.key === 'ArrowDown') {
        navigateToNextLayer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateToPreviousLayer, navigateToNextLayer, onClose]);

  return (
    <div className="reel-viewer-container">
      <div
        ref={viewerRef}
        className="reel-viewer"
        onClick={handleTap}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="viewer-layer-image-container">
          <img
            src={currentLayer.content}
            alt={`Layer ${currentLayerIndex + 1}`}
            className="viewer-layer-image"
          />
        </div>

        <div className="viewer-close-button" onClick={onClose} title="Close">
          ✕
        </div>

        <div className="viewer-layer-indicator">
          {currentLayerIndex + 1} / {totalLayers}
        </div>

        <div className="viewer-metadata">
          <div className="metadata-header">
            <span className="username">@{currentLayer.username}</span>
          </div>
          <p className="caption">{currentLayer.caption}</p>
          <div className="likes">
            <span>❤️ {currentLayer.likes.toLocaleString()} likes</span>
          </div>
        </div>

        <div className="navigation-hints">
          {currentLayerIndex > 0 && (
            <div className="hint-previous">← Tap or swipe down</div>
          )}
          {currentLayerIndex < totalLayers - 1 && (
            <div className="hint-next">Tap or swipe up →</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReelViewer;
