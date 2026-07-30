import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DSAShape, GraphShape } from './DSAShapes';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "IS THIS FOR BEGINNERS?",
    a: "Our core curriculum starts from the absolute basics of arrays and strings before moving to advanced topics like DP and graphs. However, basic programming knowledge in at least one language is required."
  },
  {
    q: "DO YOU OFFER REFUNDS?",
    a: "Yes, we offer a 14-day no-questions-asked refund policy if you find the platform isn't the right fit for your preparation journey."
  },
  {
    q: "HOW ARE MOCK INTERVIEWS SCHEDULED?",
    a: "If you're on the Mentored plan, you can book slots directly through our calendar system. Our ex-FAANG interviewers have availability across multiple time zones."
  },
  {
    q: "WHAT LANGUAGES ARE SUPPORTED?",
    a: "Our IDE and curriculum currently support Python, Java, C++, and JavaScript. Solutions and video explanations are provided in all four languages."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--accent-pink)', borderTop: '4px solid var(--text-dark)' }}>
      
      <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '900px' }}>
        
        <motion.div 
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 className="title-massive" style={{ color: 'var(--bg-white)', textShadow: '4px 4px 0px var(--text-dark)', WebkitTextStroke: '2px var(--text-dark)' }}>
            GOT QUESTIONS?
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ x: -30 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="retro-card"
              style={{ backgroundColor: 'var(--bg-white)', cursor: 'pointer', padding: '24px', borderRadius: '16px', border: '4px solid var(--text-dark)' }}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'Titan One', fontSize: '1.25rem', color: 'var(--text-dark)', margin: 0 }}>
                  {faq.q}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={28} color="var(--text-dark)" strokeWidth={3} />
                </motion.div>
              </div>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, marginTop: 0 }}
                    animate={{ height: 'auto', marginTop: '20px' }}
                    exit={{ height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ fontWeight: 800, color: 'var(--text-dark)', fontSize: '1.1rem', lineHeight: 1.6, margin: 0, borderTop: '4px dashed var(--text-dark)', paddingTop: '20px' }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
      
      <GraphShapeWrapper />
    </section>
  );
};

const GraphShapeWrapper = () => (
  <DSAShape top="20%" right="-5%" delay={-8} duration={20} scale={1.2} rotation={25}>
    <GraphShape />
  </DSAShape>
);

export default FAQ;
