import React from 'react';
import { FloatingText } from '../types';

interface FloatingTextLayerProps {
  items: FloatingText[];
}

export const FloatingTextLayer: React.FC<FloatingTextLayerProps> = ({ items }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute text-2xl font-bold float-text shadow-sm"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            color: item.color,
            textShadow: '2px 2px 0 #000'
          }}
        >
          {item.text}
        </div>
      ))}
    </div>
  );
};