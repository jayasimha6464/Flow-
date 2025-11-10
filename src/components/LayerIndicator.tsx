import React from 'react';
import '../styles/LayerIndicator.css';

interface LayerIndicatorProps {
  layerCount: number;
}

const LayerIndicator: React.FC<LayerIndicatorProps> = ({ layerCount }) => {
  return (
    <div className="layer-indicator">
      {Array.from({ length: layerCount }).map((_, index) => (
        <div key={index} className="dot" />
      ))}
    </div>
  );
};

export default LayerIndicator;
