import React from 'react';
import { BookOpen, Video, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { DSAShape, LinkedListShape } from './DSAShapes';

const featureCards = [
  {
    icon: <BookOpen size={48} color="var(--text-dark)" />,
    title: 'CURATED CURRICULUM',
    desc: 'Structured paths for FAANG interviews, from arrays to dynamic programming.',
    bgColor: 'var(--accent-pink)' },
  {
    icon: <Code2 size={48} color="var(--text-dark)" />,
    title: 'LIVE CODING',
    desc: 'Practice in a real interview setting with our integrated IDE and runtime.',
    bgColor: 'var(--card-blue)' },
  {
    icon: <Video size={48} color="var(--text-dark)" />,
    title: 'EXPERT MENTORS',
    desc: '1-on-1 mock interviews and code reviews from industry veterans.',
    bgColor: 'var(--card-yellow)' }
];

const Features = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)', overflow: 'hidden', position: 'relative', borderTop: '4px solid var(--text-dark)', borderBottom: '4px solid var(--text-dark)' }}>
      <div className="container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 2 }}>
        <motion.div 
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px', padding: '0 20px' }}
        >
          <h2 className="title-massive" style={{ marginBottom: '24px', color: 'var(--text-dark)', textShadow: '4px 4px 0px var(--accent-pink)', lineHeight: 1.1 }}>
            EVERYTHING YOU NEED.
          </h2>
          <p className="text-body" style={{ color: 'var(--text-dark)', fontWeight: 800, fontSize: '1.25rem' }}>
            A comprehensive suite of tools designed to transform how you prepare for technical interviews.
          </p>
        </motion.div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '32px',
          alignItems: 'stretch'
        }}>
          {featureCards.map((feat, i) => (
            <motion.div 
              key={i} 
              initial={{ y: 50 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              style={{ display: 'flex' }}
            >
              <motion.div 
                whileHover={{ y: -8, x: -8, boxShadow: '12px 12px 0px var(--text-dark)' }}
                className="retro-card" 
                style={{ 
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: feat.bgColor,
                  transition: 'box-shadow 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)'
                }}
              >
                <div style={{ marginBottom: '32px', background: 'var(--bg-white)', display: 'inline-flex', padding: '16px', borderRadius: '12px', border: '3px solid var(--text-dark)', alignSelf: 'flex-start', boxShadow: '4px 4px 0px var(--text-dark)' }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '16px', fontFamily: 'Titan One', lineHeight: 1.1 }}>
                  {feat.title}
                </h3>
                <p className="text-body" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                  {feat.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      <LinkedListShapeWrapper />
    </section>
  );
};

const LinkedListShapeWrapper = () => (
  <DSAShape top="35%" left="-5%" delay={-2} duration={18} scale={1.2} rotation={-15}>
    <LinkedListShape />
  </DSAShape>
);

export default Features;
