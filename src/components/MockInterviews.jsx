import React from 'react';
import { motion } from 'framer-motion';
import { DSAShape, BinaryTreeShape } from './DSAShapes';

const MockInterviews = () => {
  return (
    <section className="section-padding bg-teal" style={{ position: 'relative', overflow: 'hidden', borderTop: '4px solid var(--text-dark)', borderBottom: '4px solid var(--text-dark)' }}>
      
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
          
          <motion.div 
            initial={{ x: -50 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ flex: '1 1 400px' }}
          >
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ 
                fontFamily: 'Titan One', 
                fontSize: 'clamp(3rem, 8vw, 5rem)', 
                color: 'var(--bg-white)', 
                textShadow: '4px 4px 0px var(--text-dark)', 
                WebkitTextStroke: '2px var(--text-dark)', 
                lineHeight: 1 
              }}>
                REAL PRESSURE.
              </h2>
              <h2 style={{ 
                fontFamily: 'Titan One', 
                fontSize: 'clamp(3rem, 8vw, 5rem)', 
                color: 'var(--card-yellow)', 
                textShadow: '4px 4px 0px var(--text-dark)', 
                WebkitTextStroke: '2px var(--text-dark)', 
                lineHeight: 1,
                marginLeft: '20px'
              }}>
                REAL GROWTH.
              </h2>
            </div>
            
            <p className="text-body" style={{ marginBottom: '40px', fontWeight: 600, fontSize: '1.25rem', maxWidth: '500px' }}>
              Our mock interview platform simulates the exact environment you'll face at top tech companies. Experience the pressure, get actionable feedback, and refine your approach with ex-FAANG engineers.
            </p>
            <button className="btn-brutal" style={{ background: 'var(--card-mint)' }}>
              BOOK A SESSION
            </button>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, y: 50 }}
            whileInView={{ scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            style={{ flex: '1 1 500px', position: 'relative' }}
          >
            <div style={{ position: 'relative' }}>
              {/* Decorative background block (fixes the weird floating shadow from before) */}
              <div className="retro-card" style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--card-blue)',
                zIndex: 1
              }}></div>

              {/* The main testimonial card */}
              <motion.div 
                whileHover={{ y: -5, x: -5 }}
                className="retro-card"
                style={{ 
                  backgroundColor: 'var(--bg-white)',
                  position: 'relative',
                  zIndex: 2,
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--accent-pink)', border: '4px solid var(--text-dark)', boxShadow: '4px 4px 0px var(--text-dark)' }}></div>
                  <div>
                    <h4 style={{ fontFamily: 'Titan One', fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '4px' }}>SARAH CHEN</h4>
                    <p style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)', background: 'var(--card-yellow)', display: 'inline-block', padding: '4px 8px', borderRadius: '4px', border: '2px solid var(--text-dark)' }}>Ex-Google Interviewer</p>
                  </div>
                </div>
                
                <h3 style={{ fontFamily: 'Space Mono', fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-dark)', lineHeight: 1.5 }}>
                  "Your approach to the graph traversal was solid, but let's optimize the space complexity."
                </h3>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {['Communication', 'Problem Solving', 'Code Quality'].map(tag => (
                    <span key={tag} style={{ 
                      padding: '6px 16px', 
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      background: 'var(--bg-dark)',
                      color: 'var(--text-light)',
                      borderRadius: '999px',
                      border: '2px solid var(--text-dark)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
              
              {/* Floating 'sticker' badge */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 10 }}
                transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.8 }}
                style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-pink)',
                  border: '4px solid var(--text-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 3,
                  boxShadow: '4px 4px 0px var(--text-dark)',
                  color: 'var(--text-dark)',
                  fontFamily: 'Titan One',
                  fontSize: '1.2rem',
                  textAlign: 'center',
                  lineHeight: 1.1
                }}
              >
                100%<br/>VERIFIED
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
      <BinaryTreeShapeWrapper />
    </section>
  );
};

const BinaryTreeShapeWrapper = () => (
  <DSAShape bottom="-10%" right="10%" delay={-6} duration={15} scale={1} rotation={-20}>
    <BinaryTreeShape />
  </DSAShape>
);

export default MockInterviews;
