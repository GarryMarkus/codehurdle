import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const stories = [
  {
    name: "PRIYA PATEL",
    role: "SWE @ Google",
    quote: "The mock interviews were exactly what I needed. The feedback was brutally honest but incredibly constructive.",
    color: "var(--card-mint)"
  },
  {
    name: "DAVID CHEN",
    role: "Frontend @ Meta",
    quote: "I was struggling with graph algorithms for months. Codehurdle's curriculum broke it down into digestible patterns.",
    color: "var(--card-blue)"
  },
  {
    name: "SARAH JENKINS",
    role: "Backend @ Amazon",
    quote: "No fluff, just pure grinding and pattern recognition. This gave me the exact roadmap I needed.",
    color: "var(--accent-pink)"
  },
  {
    name: "ALEX KIM",
    role: "Senior @ Netflix",
    quote: "The system design modules are insane. It's like having a staff engineer sitting next to you explaining everything.",
    color: "var(--card-yellow)"
  }
];

const SuccessStories = () => {
  return (
    <div className="bg-dark" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      
      {/* Header */}
      <section style={{ padding: '160px 40px 80px', borderBottom: '4px solid var(--text-dark)', backgroundColor: 'var(--bg-white)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          <div style={{ marginBottom: '40px', textAlign: 'left' }}>
            <Link to="/" className="btn-brutal" style={{ background: 'var(--accent-pink)', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}>
              <ArrowLeft strokeWidth={4} size={20} /> BACK TO HOME
            </Link>
          </div>

          <motion.div initial={{ y: 50 }} animate={{ y: 0 }} transition={{ type: 'spring', bounce: 0.4 }}>
            <h1 className="title-massive" style={{ color: 'var(--text-dark)', textShadow: '6px 6px 0px var(--accent-pink)', WebkitTextStroke: '2px var(--text-dark)' }}>
              PROOF OF WORK.
            </h1>
            <p className="text-body" style={{ color: 'var(--text-dark)', fontSize: '1.5rem', fontWeight: 'normal', maxWidth: '800px', margin: '32px auto 0' }}>
              We don't do fluff. We build engineers who clear loops. Read what our alumni have to say.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strict Grid Section */}
      <section style={{ padding: '80px 40px', position: 'relative', zIndex: 2 }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
            {stories.map((story, i) => (
              <motion.div 
                key={i}
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', bounce: 0.4, delay: i * 0.1 }}
                className="retro-card"
                whileHover={{ y: -8, x: -8, boxShadow: '16px 16px 0px var(--text-dark)' }}
                style={{ 
                  backgroundColor: story.color, 
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '350px'
                }}
              >
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: 'var(--bg-white)', padding: '8px 16px', border: '3px solid var(--text-dark)', borderRadius: '999px', fontFamily: 'Titan One', fontSize: '1.25rem', marginBottom: '24px', boxShadow: '2px 2px 0px var(--text-dark)' }}>
                    {story.role}
                  </div>
                  <h3 style={{ fontFamily: 'Space Mono', fontWeight: 'normal', fontSize: '1.5rem', lineHeight: 1.4, marginBottom: '32px' }}>
                    "{story.quote}"
                  </h3>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderTop: '4px solid var(--text-dark)', paddingTop: '24px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--bg-dark)', flexShrink: 0, border: '3px solid var(--text-dark)' }}></div>
                  <p style={{ fontFamily: 'Titan One', fontSize: '1.5rem', margin: 0, textTransform: 'uppercase' }}>{story.name}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Removed bottom back button */}
        </div>
      </section>

    </div>
  );
};

export default SuccessStories;
