import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function BackgroundMesh() {
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);

  const springX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      rawX.set(e.clientX - 300);
      rawY.set(e.clientY - 300);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Hardware-accelerated Spring Mouse Spotlight (clean background without grid boxes) */}
      <motion.div
        style={{
          position: 'absolute',
          borderRadius: '50%',
          width: '600px',
          height: '600px',
          x: springX,
          y: springY,
          background: 'radial-gradient(circle, var(--ambient-orb-2) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(55px)',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      />

      {/* Ambient Orb 1 - Top Left */}
      <div
        style={{
          position: 'absolute',
          top: '-180px',
          left: '-160px',
          width: '680px',
          height: '680px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--ambient-orb-1) 0%, rgba(0,0,0,0) 65%)',
          filter: 'blur(90px)',
          opacity: 0.55,
          animation: 'pulse-slow 12s ease-in-out infinite alternate',
          pointerEvents: 'none',
        }}
      />

      {/* Ambient Orb 2 - Right Mid */}
      <div
        style={{
          position: 'absolute',
          top: '42%',
          right: '-180px',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--ambient-orb-2) 0%, rgba(0,0,0,0) 65%)',
          filter: 'blur(95px)',
          opacity: 0.45,
          animation: 'pulse-slow 14s ease-in-out infinite alternate-reverse',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
