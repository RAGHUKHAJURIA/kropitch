'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, ReactNode } from 'react';
import styles from './HeroRotatingCircles.module.css';

export default function HeroRotatingCircles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return a static version or null for SSR to prevent hydration mismatch
    return <div className={styles.container} style={{ opacity: 0 }}></div>;
  }

  return (
    <div className={styles.container}>
      {/* Core Center */}
      <div className={styles.core}>
        <span className={styles.coreNumber}>10k+</span>
        <span className={styles.coreText}>Founders</span>
      </div>

      {/* Inner Orbit (Orbit 1) */}
      <motion.div 
        className={`${styles.orbit} ${styles.orbit1}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <OrbitItem angle={0} color="#6366f1" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        } />
        <OrbitItem angle={120} color="#a855f7" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        } />
        <OrbitItem angle={240} color="#ec4899" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
        } />
      </motion.div>

      {/* Middle Orbit (Orbit 2) */}
      <motion.div 
        className={`${styles.orbit} ${styles.orbit2}`}
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        <OrbitItem angle={45} color="#14b8a6" reverse icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        } />
        <OrbitItem angle={135} color="#f59e0b" reverse icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
        } />
        <OrbitItem angle={225} color="#3b82f6" reverse icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
        } />
        <OrbitItem angle={315} color="#10b981" reverse icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        } />
      </motion.div>

      {/* Outer Orbit (Orbit 3) */}
      <motion.div 
        className={`${styles.orbit} ${styles.orbit3}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <OrbitItem angle={90} color="#ef4444" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
        } />
        <OrbitItem angle={210} color="#8b5cf6" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
        } />
        <OrbitItem angle={330} color="#f43f5e" icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        } />
      </motion.div>

      {/* Ambient Glows */}
      <div className={styles.ambientGlow} />
    </div>
  );
}

// Helper to position items precisely on the circular path
function OrbitItem({ angle, icon, color, reverse = false }: { angle: number, icon: ReactNode, color: string, reverse?: boolean }) {
  // Convert angle to radians to find X, Y on the circle
  const radian = (angle * Math.PI) / 180;
  // Radius is 50% since it's absolutely positioned within its containing circle
  const radius = 50; 
  
  const top = `calc(50% - ${radius * Math.cos(radian)}%)`;
  const left = `calc(50% + ${radius * Math.sin(radian)}%)`;

  return (
    <motion.div 
      className={styles.orbitItem}
      style={{ top, left, borderColor: color, color: color }}
      // If the parent rotates 360, this needs to rotate -360 to stay visually upright
      animate={{ rotate: reverse ? 360 : -360 }}
      transition={{ 
        duration: reverse ? 35 : (angle % 2 === 0 ? 45 : 25), // Match parent duration exactly
        repeat: Infinity, 
        ease: "linear" 
      }}
    >
      <div className={styles.orbitItemGlow} style={{ background: color }} />
      {icon}
    </motion.div>
  );
}
