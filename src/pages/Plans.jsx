import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const Plans = () => {
  return (
    <motion.div 
      initial={{ y: 30 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="section-padding bg-dark" style={{ minHeight: '100vh', paddingTop: '140px' }}
    >
      <div className="container" style={{ maxWidth: '900px' }}>
        
        <div style={{ marginBottom: '40px', textAlign: 'left' }}>
          <Link to="/" className="btn-brutal" style={{ background: 'var(--accent-pink)', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}>
            <ArrowLeft strokeWidth={4} size={20} /> BACK TO HOME
          </Link>
        </div>

        <h1 className="title-massive" style={{ marginBottom: '40px', textAlign: 'center', color: 'var(--bg-white)', textShadow: '6px 6px 0px var(--text-dark)', WebkitTextStroke: '2px var(--text-dark)' }}>PLANS</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          
          <div className="retro-card bg-teal">
            <h3 style={{ fontSize: '2.5rem', marginBottom: '16px', fontFamily: 'Titan One' }}>SELF-PACED</h3>
            <p style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '24px' }}>$49<span style={{ fontSize: '1.5rem' }}>/mo</span></p>
            <ul style={{ listStyle: 'none', marginBottom: '32px', fontSize: '1.1rem', lineHeight: 2, fontWeight: 800 }}>
              <li>✓ Full Curriculum Access</li>
              <li>✓ 500+ Practice Problems</li>
              <li>✓ Community Discord</li>
            </ul>
            <button className="btn-brutal" style={{ width: '100%', background: 'var(--bg-white)' }}>CHOOSE PLAN</button>
          </div>

          <div className="retro-card" style={{ background: 'var(--card-mint)' }}>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '16px', fontFamily: 'Titan One' }}>MENTORED</h3>
            <p style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '24px' }}>$199<span style={{ fontSize: '1.5rem' }}>/mo</span></p>
            <ul style={{ listStyle: 'none', marginBottom: '32px', fontSize: '1.1rem', lineHeight: 2, fontWeight: 800 }}>
              <li>✓ Everything in Self-Paced</li>
              <li>✓ 2 Mock Interviews / month</li>
              <li>✓ Resume Review</li>
              <li>✓ 1-on-1 Mentorship</li>
            </ul>
            <button className="btn-brutal" style={{ width: '100%', background: 'var(--card-yellow)' }}>CHOOSE PLAN</button>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default Plans;
