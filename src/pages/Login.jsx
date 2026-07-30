import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DSAShape, BinaryTreeShape } from '../components/DSAShapes';

const Login = () => {
  return (
    <motion.div 
      initial={{ }}
      animate={{ }}
      transition={{ duration: 0.4 }}
      style={{ height: '100vh', overflow: 'hidden', display: 'flex', flexWrap: 'nowrap' }}
    >
      
      {/* Left Side: Branding / Graphic */}
      <div className="bg-teal" style={{ 
        flex: '1 1 50%', 
        padding: '40px', 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        borderRight: '4px solid var(--text-dark)'
      }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" className="btn-brutal" style={{ background: 'var(--accent-pink)', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}>
            <ArrowLeft strokeWidth={4} size={20} /> BACK TO HOME
          </Link>
        </div>

        <div style={{ position: 'relative', zIndex: 2, marginTop: '40px' }}>
          <h1 className="title-massive" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--bg-white)', textShadow: '6px 6px 0px var(--text-dark)', WebkitTextStroke: '2px var(--text-dark)', lineHeight: 1 }}>
            GET BACK <br/>
            TO THE <br/>
            GRIND.
          </h1>
          <p className="text-body" style={{ marginTop: '16px', fontSize: '1.1rem', fontWeight: 800, maxWidth: '400px', color: 'var(--text-dark)' }}>
            Your dream role at FAANG is waiting. Log in to pick up where you left off.
          </p>
        </div>
        
        <DSAShape bottom="-10%" right="-10%" delay={0} duration={20} scale={1.5} rotation={-15}>
          <BinaryTreeShape />
        </DSAShape>
      </div>

      {/* Right Side: Form */}
      <div className="bg-dark" style={{ 
        flex: '1 1 50%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '24px',
        position: 'relative',
        zIndex: 2
      }}>
        
        <div style={{ position: 'relative', maxWidth: '480px', width: '100%' }}>
          
          {/* Decorative floating badge */}
          <div style={{ 
            position: 'absolute', 
            top: '-20px', 
            right: '-20px', 
            backgroundColor: 'var(--card-blue)', 
            border: '4px solid var(--text-dark)', 
            padding: '8px 16px', 
            fontFamily: 'Space Mono', 
            fontWeight: 800,
            transform: 'rotate(10deg)', 
            zIndex: 10,
            boxShadow: '4px 4px 0px var(--text-dark)'
          }}>
            SECURE LOGIN
          </div>

          <div className="retro-card" style={{ padding: '32px', background: 'var(--card-yellow)', position: 'relative', zIndex: 1, borderRadius: '0' }}>
            
            <h2 style={{ fontFamily: 'Titan One', fontSize: '2.5rem', marginBottom: '8px', color: 'var(--text-dark)', lineHeight: 1 }}>WELCOME BACK</h2>
            <p className="text-body" style={{ marginBottom: '24px', fontWeight: 'normal', color: 'var(--text-dark)', fontSize: '1.1rem' }}>
              Authorize your session to continue.
            </p>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 800, fontFamily: 'Space Mono', color: 'var(--text-dark)', fontSize: '1.1rem' }}>EMAIL ADDRESS</label>
                <input type="email" placeholder="coder@faang.com" style={{
                  width: '100%', padding: '12px', border: '4px solid var(--text-dark)', borderRadius: '0',
                  fontFamily: 'Space Mono', fontSize: '1.25rem', backgroundColor: 'var(--bg-white)', fontWeight: 'normal',
                  boxShadow: '6px 6px 0px var(--text-dark)', color: 'var(--text-dark)', outline: 'none',
                  transition: 'transform 0.1s, box-shadow 0.1s'
                }} 
                onFocus={(e) => { e.target.style.transform = 'translate(-4px, -4px)'; e.target.style.boxShadow = '10px 10px 0px var(--text-dark)'; e.target.style.backgroundColor = 'var(--card-mint)'; }}
                onBlur={(e) => { e.target.style.transform = 'translate(0px, 0px)'; e.target.style.boxShadow = '6px 6px 0px var(--text-dark)'; e.target.style.backgroundColor = 'var(--bg-white)'; }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 800, fontFamily: 'Space Mono', color: 'var(--text-dark)', fontSize: '1.1rem' }}>PASSWORD</label>
                <input type="password" placeholder="••••••••" style={{
                  width: '100%', padding: '12px', border: '4px solid var(--text-dark)', borderRadius: '0',
                  fontFamily: 'Space Mono', fontSize: '1.25rem', backgroundColor: 'var(--bg-white)', fontWeight: 'normal',
                  boxShadow: '6px 6px 0px var(--text-dark)', color: 'var(--text-dark)', outline: 'none',
                  transition: 'transform 0.1s, box-shadow 0.1s'
                }} 
                onFocus={(e) => { e.target.style.transform = 'translate(-4px, -4px)'; e.target.style.boxShadow = '10px 10px 0px var(--text-dark)'; e.target.style.backgroundColor = 'var(--card-mint)'; }}
                onBlur={(e) => { e.target.style.transform = 'translate(0px, 0px)'; e.target.style.boxShadow = '6px 6px 0px var(--text-dark)'; e.target.style.backgroundColor = 'var(--bg-white)'; }}
                />
              </div>
              
              <button type="button" className="btn-brutal" style={{ marginTop: '16px', width: '100%', background: 'var(--text-dark)', color: 'var(--bg-white)', fontFamily: 'Space Mono', fontWeight: 800, fontSize: '1.25rem', padding: '12px', borderRadius: '0', boxShadow: '6px 6px 0px var(--accent-pink)' }}>
                INITIATE LOGIN
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
              <div style={{ flex: 1, height: '4px', background: 'var(--text-dark)' }}></div>
              <span style={{ fontFamily: 'Space Mono', fontWeight: 800, color: 'var(--text-dark)', fontSize: '1.1rem' }}>OR BYPASS WITH</span>
              <div style={{ flex: 1, height: '4px', background: 'var(--text-dark)' }}></div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <button type="button" className="btn-brutal" style={{ flex: 1, background: 'var(--bg-white)', fontFamily: 'Space Mono', fontWeight: 800, padding: '12px', fontSize: '1rem', borderRadius: '0', boxShadow: '4px 4px 0px var(--text-dark)' }}>
                GOOGLE
              </button>
              <button type="button" className="btn-brutal" style={{ flex: 1, background: 'var(--bg-white)', fontFamily: 'Space Mono', fontWeight: 800, padding: '12px', fontSize: '1rem', borderRadius: '0', boxShadow: '4px 4px 0px var(--text-dark)' }}>
                GITHUB
              </button>
            </div>
            
            <p style={{ textAlign: 'center', marginTop: '24px', fontWeight: 'normal', color: 'var(--text-dark)', fontSize: '1rem' }}>
              NEW HERE? <a href="#" style={{ color: 'var(--text-dark)', textDecoration: 'underline', fontFamily: 'Space Mono', fontWeight: 800 }}>CREATE ACCOUNT</a>
            </p>

          </div>
        </div>
        
      </div>
      
    </motion.div>
  );
};

export default Login;
