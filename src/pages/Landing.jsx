import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Marquee from '../components/Marquee';
import MockInterviews from '../components/MockInterviews';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

// Section Wrapper for Scroll Reveal Animation
const SectionWrapper = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ y: 80 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1], delay }}
  >
    {children}
  </motion.div>
);

const Landing = () => {
  return (
    <div style={{ position: 'relative' }}>
      
      {/* Hero loads immediately, no entrance scale needed */}
      <Hero />

      <SectionWrapper><Features /></SectionWrapper>
      
      {/* Marquee can just pop in */}
      <motion.div initial={{ }} whileInView={{ }} viewport={{ once: true }}>
        <Marquee />
      </motion.div>

      <SectionWrapper><MockInterviews /></SectionWrapper>
      <SectionWrapper><FAQ /></SectionWrapper>
      <SectionWrapper><CTA /></SectionWrapper>
      
      <Footer />
    </div>
  );
};

export default Landing;
