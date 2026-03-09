'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import styles from '../app/page.module.css';

export default function HeroCursorLight() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Initialize to center roughly, but only set securely on mount
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Use springs for smooth trailing "candle" effect
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Default center position
    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      centerX = rect.width / 2;
      centerY = rect.height / 2;
    }

    mouseX.set(centerX);
    mouseY.set(centerY);

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Check if mouse is within the hero section bounds
      if (
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom
      ) {
        mouseX.set(x);
        mouseY.set(y);
      } else {
        // If mouse leaves the area, gently return the light to the center
        mouseX.set(rect.width / 2);
        mouseY.set(rect.height / 2);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <motion.div 
        className={styles.heroBackgroundInteractive}
        style={{
          left: springX,
          top: springY,
          x: "-50%",
          y: "-50%"
        }}
      />
    </div>
  );
}
