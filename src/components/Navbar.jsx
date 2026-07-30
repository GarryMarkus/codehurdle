import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        background: 'var(--bg-white)',
        borderBottom: '4px solid var(--text-dark)',
        boxShadow: '0px 4px 0px var(--text-dark)',
        zIndex: 10000,
        padding: '12px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      
      {/* Left Links */}
      <div style={{ display: 'flex', gap: '30px', flex: 1 }}>
        <Link 
          to="/curriculum" 
          className="nav-link" 
          style={{ color: 'var(--text-dark)', fontFamily: 'Space Mono', fontWeight: 800, textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '0.05em' }}
        >
          Curriculum
        </Link>
        <Link 
          to="/success-stories" 
          className="nav-link" 
          style={{ color: 'var(--text-dark)', fontFamily: 'Space Mono', fontWeight: 800, textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '0.05em' }}
        >
          Success Stories
        </Link>
      </div>

      {/* Logo */}
      <div style={{ flex: 1, textAlign: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
          <span style={{ 
            fontFamily: 'Titan One', 
            fontSize: '1.75rem', 
            color: 'var(--accent-pink)',
            textShadow: '3px 3px 0px var(--text-dark)',
            WebkitTextStroke: '2px var(--text-dark)'
          }}>
            CODEHURDLE
          </span>
        </Link>
      </div>

      {/* Right Links & CTA */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center', justifyContent: 'flex-end', flex: 1 }}>
        <Link 
          to="/login" 
          className="nav-link" 
          style={{ color: 'var(--text-dark)', fontFamily: 'Space Mono', fontWeight: 800, textTransform: 'uppercase', fontSize: '1rem', letterSpacing: '0.05em' }}
        >
          Login
        </Link>
        <Link to="/plans" className="btn-brutal" style={{ padding: '8px 20px', fontSize: '0.9rem', background: 'var(--card-yellow)' }}>
          GET STARTED
        </Link>
      </div>
      
    </motion.nav>
  );
};

export default Navbar;
