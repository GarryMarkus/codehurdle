import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DSAShape, BinaryTreeShape } from './DSAShapes';

const Hero = () => {

  return (
    <section style={{ 
      position: 'relative', 
      zIndex: 2, 
      backgroundColor: 'transparent',
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      overflow: 'hidden'
    }}>
      
      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '900px', paddingTop: '80px' }}>
        
        <motion.h1 
          style={{ 
            marginBottom: '24px',
            color: 'var(--bg-white)',
            textShadow: '8px 8px 0px var(--text-dark)',
            WebkitTextStroke: '2px var(--text-dark)'
          }}
          className="title-massive" 
        >
          ALGORITHMS <br/>
          <span style={{ color: 'var(--accent-pink)' }}>THAT MOVE</span> <br/>
          CAREERS.
        </motion.h1>

        <motion.p 
          style={{ 
            maxWidth: '600px', 
            margin: '0 auto 48px',
            fontSize: '1.25rem',
            fontWeight: 800,
            color: 'var(--text-light)'
          }}
          className="text-body" 
        >
          Codehurdle is the one-stop prep management platform for aspiring software engineers to crack their dream FAANG interviews.
        </motion.p>
        
        <motion.div 
          style={{ 
            display: 'flex', gap: '24px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' 
          }}
        >
          <Link to="/plans" className="btn-brutal" style={{ fontSize: '1.25rem', padding: '20px 48px', background: 'var(--accent-pink)' }}>
            GET STARTED
          </Link>
          <Link to="/curriculum" className="btn-brutal" style={{ 
            fontSize: '1.25rem', 
            padding: '20px 48px', 
            backgroundColor: 'var(--card-mint)' 
          }}>
            VIEW CURRICULUM
          </Link>
        </motion.div>
      </div>

      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <BinaryTreeShapeWrapper />
      </div>
    </section>
  );
};

const BinaryTreeShapeWrapper = () => (
  <DSAShape top="10%" right="5%" delay={0} duration={15} scale={1.2} rotation={10}>
    <BinaryTreeShape />
  </DSAShape>
);

export default Hero;
