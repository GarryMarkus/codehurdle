import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DSAShape, LinkedListShape } from '../components/DSAShapes';
import { Code, GitBranch, Cpu, ArrowLeft } from 'lucide-react';

const curriculumData = [
  {
    weeks: "WEEK 1-3",
    title: "FOUNDATIONS & PATTERNS",
    desc: "Master the core patterns that appear in 60% of all interviews. Arrays, Strings, Hash Maps, and Two-Pointer techniques.",
    color: "var(--card-yellow)",
    icon: <Code size={32} strokeWidth={3} />
  },
  {
    weeks: "WEEK 4-7",
    title: "COMPLEX STRUCTURES",
    desc: "Learn to traverse and manipulate complex data intuitively. Linked Lists, Trees, Stacks, and Queues.",
    color: "var(--card-blue)",
    icon: <GitBranch size={32} strokeWidth={3} />
  },
  {
    weeks: "WEEK 8-12",
    title: "ADVANCED ALGORITHMS",
    desc: "Conquer the hardest problems they can throw at you. Dynamic Programming, Graphs, and Advanced Recursion.",
    color: "var(--accent-pink)",
    icon: <Cpu size={32} strokeWidth={3} />
  }
];

const Curriculum = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-white)', position: 'relative' }}>
      
      {/* Header Section */}
      <section style={{ backgroundColor: 'var(--bg-dark)', padding: '120px 20px 80px', borderBottom: '8px solid var(--text-dark)', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10, maxWidth: '1000px' }}>
          <motion.div initial={{ y: 50 }} animate={{ y: 0 }} transition={{ type: 'spring', bounce: 0.4 }}>
          <div style={{ marginBottom: '40px', textAlign: 'left' }}>
            <Link to="/" className="btn-brutal" style={{ background: 'var(--accent-pink)', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}>
              <ArrowLeft strokeWidth={4} size={20} /> BACK TO HOME
            </Link>
          </div>
            <h1 className="title-massive" style={{ color: 'var(--card-mint)', textShadow: '6px 6px 0px var(--text-dark)', WebkitTextStroke: '2px var(--text-dark)' }}>
              THE ROADMAP.
            </h1>
            <p className="text-body" style={{ color: 'var(--bg-white)', fontSize: '1.5rem', fontWeight: 800, maxWidth: '600px', marginTop: '24px' }}>
              An exhaustive, 12-week program designed to take you from fundamentals to advanced algorithmic design.
            </p>
          </motion.div>
        </div>
        <LinkedListShapeWrapper />
      </section>

      {/* Timeline Section */}
      <section className="section-padding" style={{ position: 'relative' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'relative' }}>
            
            {/* The vertical line */}
            <div style={{ 
              position: 'absolute', 
              left: '40px', 
              top: '20px', 
              bottom: '20px', 
              width: '8px', 
              backgroundColor: 'var(--text-dark)',
              zIndex: 0
            }}></div>

            {curriculumData.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ x: -50 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: 'spring', bounce: 0.4, delay: i * 0.1 }}
                style={{ display: 'flex', gap: '32px', position: 'relative', zIndex: 1 }}
              >
                
                {/* Node icon */}
                <div style={{ 
                  width: '88px', 
                  height: '88px', 
                  borderRadius: '50%', 
                  backgroundColor: item.color,
                  border: '6px solid var(--text-dark)',
                  boxShadow: '4px 4px 0px var(--text-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '16px'
                }}>
                  {item.icon}
                </div>

                {/* Card */}
                <motion.div 
                  className="retro-card"
                  whileHover={{ y: -8, x: -8, boxShadow: '16px 16px 0px var(--text-dark)' }}
                  style={{ 
                    flex: 1, 
                    backgroundColor: item.color,
                    padding: '40px'
                  }}
                >
                  <div style={{ display: 'inline-block', backgroundColor: 'var(--bg-white)', padding: '8px 16px', border: '3px solid var(--text-dark)', borderRadius: '999px', fontFamily: 'Titan One', fontSize: '1.25rem', marginBottom: '16px', boxShadow: '2px 2px 0px var(--text-dark)' }}>
                    {item.weeks}
                  </div>
                  <h3 style={{ fontSize: '2.5rem', marginBottom: '16px', fontFamily: 'Titan One', lineHeight: 1.1, textTransform: 'uppercase' }}>
                    {item.title}
                  </h3>
                  <p className="text-body" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    {item.desc}
                  </p>
                </motion.div>

              </motion.div>
            ))}

          </div>
          
        </div>
      </section>

    </div>
  );
};

const LinkedListShapeWrapper = () => (
  <DSAShape top="10%" right="-5%" delay={0} duration={15} scale={1.2} rotation={15}>
    <LinkedListShape />
  </DSAShape>
);

export default Curriculum;
