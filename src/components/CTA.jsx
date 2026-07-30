import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DSAShape, GraphShape } from './DSAShapes';

const CTA = () => {
  return (
    <section style={{ 
      position: 'relative', 
      overflow: 'hidden', 
      borderTop: '4px solid var(--text-dark)', 
      background: 'linear-gradient(135deg, var(--card-yellow) 50%, var(--bg-dark) 50%)',
      padding: '120px 0'
    }}>
      <motion.div 
        initial={{ scale: 0.9 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
        className="container" 
        style={{ 
          textAlign: 'center', 
          position: 'relative', 
          zIndex: 2,
          backgroundColor: 'var(--bg-white)',
          padding: '80px 40px',
          border: '4px solid var(--text-dark)',
          boxShadow: '16px 16px 0px var(--text-dark)',
          maxWidth: '800px'
        }}
      >
        <h2 className="title-massive" style={{ marginBottom: '32px', color: 'var(--accent-pink)', textShadow: '4px 4px 0px var(--text-dark)', WebkitTextStroke: '2px var(--text-dark)' }}>
          READY TO PASS?
        </h2>
        <p className="text-body" style={{ marginBottom: '48px', fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)' }}>
          Join thousands of engineers landing their dream roles.
        </p>
        <Link to="/plans" className="btn-brutal" style={{ background: 'var(--card-mint)', fontSize: '1.5rem', padding: '24px 48px' }}>
          START YOUR JOURNEY
        </Link>
      </motion.div>
      <GraphShapeWrapper />
    </section>
  );
};

const GraphShapeWrapper = () => (
  <DSAShape top="10%" right="10%" delay={-2} duration={12} scale={1.2} rotation={45}>
    <GraphShape />
  </DSAShape>
);

export default CTA;
