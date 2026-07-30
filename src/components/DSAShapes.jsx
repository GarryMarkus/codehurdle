import React from 'react';

export const DSAShape = ({ top, left, right, bottom, delay, duration, scale, rotation = 0, children }) => (
  <div style={{
    position: 'absolute',
    top, left, right, bottom,
    animation: `float-slow ${duration}s ease-in-out infinite`,
    animationDelay: `${delay}s`,
    transform: `scale(${scale}) rotate(${rotation}deg)`,
    pointerEvents: 'none',
    zIndex: 0
  }}>
    {children}
  </div>
);

export const BinaryTreeShape = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" style={{ filter: 'drop-shadow(4px 4px 0px var(--text-dark))' }}>
    <path d="M100 40 L50 100 M100 40 L150 100 M50 100 L20 160 M50 100 L80 160 M150 100 L120 160 M150 100 L180 160" stroke="var(--card-mint)" strokeWidth="8" />
    <circle cx="100" cy="40" r="20" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="50" cy="100" r="20" fill="var(--accent-pink)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="150" cy="100" r="20" fill="var(--card-blue)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="20" cy="160" r="20" fill="var(--card-yellow)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="80" cy="160" r="20" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="120" cy="160" r="20" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="6" />
    <circle cx="180" cy="160" r="20" fill="var(--card-mint)" stroke="var(--text-dark)" strokeWidth="6" />
  </svg>
);

export const LinkedListShape = () => (
  <svg width="240" height="80" viewBox="0 0 240 80" style={{ filter: 'drop-shadow(4px 4px 0px var(--text-dark))' }}>
    <path d="M60 40 L100 40 M160 40 L200 40" stroke="var(--accent-pink)" strokeWidth="6" strokeDasharray="10,10" />
    <rect x="10" y="20" width="50" height="40" rx="8" fill="var(--card-blue)" stroke="var(--text-dark)" strokeWidth="4" />
    <rect x="35" y="20" width="25" height="40" rx="0" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="4" />
    
    <rect x="110" y="20" width="50" height="40" rx="8" fill="var(--card-yellow)" stroke="var(--text-dark)" strokeWidth="4" />
    <rect x="135" y="20" width="25" height="40" rx="0" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="4" />
    
    <rect x="210" y="20" width="50" height="40" rx="8" fill="var(--card-mint)" stroke="var(--text-dark)" strokeWidth="4" />
    <rect x="235" y="20" width="25" height="40" rx="0" fill="var(--bg-dark)" stroke="var(--text-dark)" strokeWidth="4" />
  </svg>
);

export const GraphShape = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" style={{ filter: 'drop-shadow(4px 4px 0px var(--text-dark))' }}>
    <path d="M100 20 L160 80 L140 160 L60 160 L40 80 Z" stroke="var(--card-yellow)" strokeWidth="6" fill="none" />
    <path d="M100 20 L140 160 M40 80 L160 80 M60 160 L100 20 M140 160 L40 80" stroke="var(--card-yellow)" strokeWidth="6" strokeDasharray="8,8" />
    <circle cx="100" cy="20" r="16" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="5" />
    <circle cx="160" cy="80" r="16" fill="var(--accent-pink)" stroke="var(--text-dark)" strokeWidth="5" />
    <circle cx="140" cy="160" r="16" fill="var(--card-blue)" stroke="var(--text-dark)" strokeWidth="5" />
    <circle cx="60" cy="160" r="16" fill="var(--card-mint)" stroke="var(--text-dark)" strokeWidth="5" />
    <circle cx="40" cy="80" r="16" fill="var(--bg-white)" stroke="var(--text-dark)" strokeWidth="5" />
  </svg>
);
