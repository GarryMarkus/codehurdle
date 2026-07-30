import React from 'react';

const Marquee = () => {
  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span>DATA STRUCTURES</span>
        <span className="marquee-pill">SYSTEM DESIGN</span>
        <span>ALGORITHMS</span>
        <span className="marquee-pill" style={{ background: 'var(--card-mint)' }}>MOCK INTERVIEWS</span>
        <span>FAANG PREP</span>
        <span className="marquee-pill" style={{ background: 'var(--card-yellow)' }}>DATA STRUCTURES</span>
        <span>SYSTEM DESIGN</span>
        <span className="marquee-pill" style={{ background: 'var(--card-blue)' }}>ALGORITHMS</span>
      </div>
    </div>
  );
};

export default Marquee;
