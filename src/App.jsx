import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Plans from './pages/Plans';
import Curriculum from './pages/Curriculum';
import SuccessStories from './pages/SuccessStories';
import CustomCursor from './components/CustomCursor';
import './index.css';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "12px",
        background: "var(--card-yellow)",
        zIndex: 10000,
        borderBottom: "4px solid var(--text-dark)"
      }}
    />
  );
};

const MainLayout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <div className="spotlight-grid" />
      {isLandingPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/success-stories" element={<SuccessStories />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <div>
        <MainLayout />
      </div>
    </Router>
  );
}

export default App;
