import React, { useRef, useEffect } from 'react';
import { Reel } from '../data/mockReels';
import '../styles/PreviewOverlay.css';

interface PreviewOverlayProps {
  reel: Reel;
  onDismiss: () => void;
}

const PreviewOverlay: React.FC<PreviewOverlayProps> = ({
  reel,
  onDismiss,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerUp = (e: PointerEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        onDismiss();
      }
    };

    const handleTouchEnd = () => {
      onDismiss();
    };

    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onDismiss]);

  return (
    <div className="preview-overlay-backdrop" onClick={onDismiss}>
      <div className="preview-overlay-container" ref={overlayRef}>
        <div className="preview-layers-stack">
          {reel.layers.map((layer, index) => (
            <div
              key={layer.id}
              className="preview-layer"
              style={{
                transform: `translateY(${index * 16}px)`,
                zIndex: index,
              }}
            >
              <img
                src={layer.content}
                alt={`Layer ${index + 1}`}
                className="preview-layer-image"
              />
              <div className="preview-layer-overlay" />
            </div>
          ))}
        </div>
        <div className="preview-info">
          <p className="preview-layer-count">
            {reel.layers.length} layer{reel.layers.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreviewOverlay;
