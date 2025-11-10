import React, { useState } from 'react';
import { Reel } from '../data/mockReels';
import ReelFeedCard from './ReelFeedCard';
import ReelViewer from './ReelViewer';
import '../styles/ReelFeed.css';

interface ReelFeedProps {
  reels: Reel[];
}

const ReelFeed: React.FC<ReelFeedProps> = ({ reels }) => {
  const [selectedReelId, setSelectedReelId] = useState<string | null>(null);
  const selectedReel = selectedReelId
    ? reels.find(r => r.id === selectedReelId)
    : null;

  const handleReelSelect = (reelId: string) => {
    setSelectedReelId(reelId);
  };

  const handleClose = () => {
    setSelectedReelId(null);
  };

  if (selectedReel) {
    return <ReelViewer reel={selectedReel} onClose={handleClose} />;
  }

  return (
    <div className="reel-feed">
      <div className="reel-feed-grid">
        {reels.map(reel => (
          <ReelFeedCard
            key={reel.id}
            reel={reel}
            onTap={handleReelSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default ReelFeed;
