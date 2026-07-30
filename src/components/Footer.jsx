import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-teal" style={{ padding: '80px 0 40px', color: 'var(--text-dark)', borderTop: '4px solid var(--text-dark)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '80px' }}>
          
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontFamily: 'Titan One', fontSize: '2.5rem', marginBottom: '24px', textShadow: '3px 3px 0px var(--bg-white)', WebkitTextStroke: '1px var(--text-dark)' }}>CODEHURDLE</h3>
            <p style={{ fontWeight: 800, maxWidth: '280px', fontSize: '1.1rem' }}>
              The #1 prep platform for ambitious software engineers to crack FAANG interviews.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 style={{ fontFamily: 'Titan One', marginBottom: '24px', fontSize: '1.25rem' }}>PLATFORM</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontWeight: 800 }}>
              <li><Link to="/curriculum" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Curriculum</Link></li>
              <li><Link to="/plans" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Plans & Pricing</Link></li>
              <li><Link to="/success-stories" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Success Stories</Link></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 style={{ fontFamily: 'Titan One', marginBottom: '24px', fontSize: '1.25rem' }}>CONNECT</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontWeight: 800 }}>
              <li><a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Twitter / X</a></li>
              <li><a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>LinkedIn</a></li>
              <li><a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Instagram</a></li>
            </ul>
          </motion.div>

        </div>

        <motion.div 
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            borderTop: '4px solid var(--text-dark)', 
            paddingTop: '32px', 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px'
          }}
        >
          <p style={{ fontSize: '1rem', fontWeight: 800 }}>
            © {new Date().getFullYear()} Codehurdle. All rights reserved.
          </p>
          
          <div style={{ display: 'flex', gap: '32px', fontWeight: 800 }}>
             <a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Privacy Policy</a>
             <a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;
