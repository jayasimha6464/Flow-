import React, { useRef, useState } from 'react';
import { Reel } from '../data/mockReels';
import LayerIndicator from './LayerIndicator';
import PreviewOverlay from './PreviewOverlay';
import '../styles/ReelFeedCard.css';

interface ReelFeedCardProps {
  reel: Reel;
  onTap: (reelId: string) => void;
}

const ReelFeedCard: React.FC<ReelFeedCardProps> = ({ reel, onTap }) => {
  const [showPreview, setShowPreview] = useState(false);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePointerDown = () => {
    longPressTimerRef.current = setTimeout(() => {
      setShowPreview(true);
    }, 400); // 400ms long-press threshold
  };

  const handlePointerUp = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handlePointerCancel = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleTap = () => {
    setShowPreview(false);
    onTap(reel.id);
  };

  return (
    <>
      <div
        className="reel-feed-card"
        onClick={handleTap}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div className="reel-tile">
          <div className="tile-placeholder" />
          <LayerIndicator layerCount={reel.layers.length} />
        </div>
      </div>

      {showPreview && (
        <PreviewOverlay
          reel={reel}
          onDismiss={() => setShowPreview(false)}
        />
      )}
    </>
  );
};

export default ReelFeedCard;
