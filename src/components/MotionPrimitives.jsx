import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion';

/**
 * Sleek top-of-viewport scroll progress indicator (Motion-inspired).
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        transformOrigin: '0%',
        background: 'linear-gradient(90deg, #0070f3 0%, #00d2ff 50%, #38bdf8 100%)',
        boxShadow: '0 0 12px rgba(0, 210, 255, 0.7)',
        zIndex: 120,
        pointerEvents: 'none',
      }}
    />
  );
}

/**
 * Interactive cursor-tracking spotlight card inspired by Origin Studios & Motion.
 */
export function SpotlightCard({
  children,
  className = '',
  style = {},
  spotlightColor = 'var(--spotlight-color)',
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {/* Dynamic pointer-tracking glow layer */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: spotlightBg,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          zIndex: 1,
        }}
      />
      <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Editorial masked text reveal for hero and page headings.
 */
export function RevealLine({ children, delay = 0, className = '', style = {} }) {
  return (
    <span style={{ display: 'block', overflow: 'hidden' }}>
      <motion.span
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
        style={{ display: 'block', ...style }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Smooth page transition wrapper for route views.
 */
export function PageTransition({ children, pageKey }) {
  return (
    <motion.div
      key={pageKey}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Infinite smooth tech & capability marquee inspired by modern studio sites.
 */
const stackItems = [
  { name: 'React.js', tag: 'UI & State' },
  { name: 'Node.js', tag: 'Runtime' },
  { name: 'Express.js', tag: 'API Layer' },
  { name: 'MongoDB', tag: 'NoSQL' },
  { name: 'React Native', tag: 'iOS & Android' },
  { name: 'AWS S3', tag: 'Cloud Storage' },
  { name: 'Razorpay API', tag: 'Fintech' },
  { name: 'WebSockets', tag: 'Real-Time' },
  { name: 'JWT & RBAC', tag: 'Security' },
  { name: 'Framer Motion', tag: '60FPS Motion' },
  { name: 'Tailwind CSS', tag: 'Design Systems' },
  { name: 'PostgreSQL', tag: 'Relational DB' },
];

export function TechMarquee() {
  return (
    <section
      aria-label="Core Engineering Stack"
      style={{
        position: 'relative',
        padding: '1.35rem 0',
        overflow: 'hidden',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--marquee-bg)',
        backdropFilter: 'blur(8px)',
        zIndex: 5,
      }}
    >
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .tech-marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 34s linear infinite;
        }
        .tech-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Edge fade masks */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '90px',
          background: 'linear-gradient(90deg, var(--bg-primary) 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '90px',
          background: 'linear-gradient(270deg, var(--bg-primary) 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <div className="tech-marquee-track">
        {[...stackItems, ...stackItems].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.45rem 1.05rem',
              marginRight: '0.85rem',
              borderRadius: '9999px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--accent-cyan)',
                boxShadow: '0 0 8px var(--accent-cyan)',
              }}
            />
            <span style={{ fontSize: '0.84rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              {item.name}
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: '600',
                color: 'var(--accent-cyan)',
                background: 'var(--badge-bg)',
                padding: '0.1rem 0.45rem',
                borderRadius: '9999px',
              }}
            >
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
