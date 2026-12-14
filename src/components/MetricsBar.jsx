import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalData } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

function AnimatedCounter({ value, duration = 1.6 }) {
  const [displayValue, setDisplayValue] = useState(value);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;

    const isPercent = value.includes('%');
    const isPlus = value.includes('+');
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));

    if (isNaN(numericPart)) {
      return;
    }

    let startTimestamp = null;
    let rafId = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = numericPart * easeOut;

      if (isPercent) {
        setDisplayValue(`${current.toFixed(1)}%`);
      } else {
        const rounded = Math.floor(current);
        setDisplayValue(`${rounded}${isPlus ? '+' : ''}`);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function MetricsBar() {
  return (
    <section
      id="metrics"
      className="section-band-alt"
      style={{
        padding: '4.5rem 0',
        zIndex: 10,
      }}
    >
      <div className="container">
        <style>{`
          .metrics-responsive-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1.25rem;
            max-width: 1080px;
            margin: 0 auto;
          }
          .metric-item-card {
            border-radius: 0.9rem;
            padding: 1.65rem 1.75rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 0.4rem;
            cursor: default;
            background: rgba(15, 23, 42, 0.42);
            border: 1px solid var(--border-subtle);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease;
          }
          [data-theme="light"] .metric-item-card {
            background: rgba(255, 255, 255, 0.82);
            border-color: rgba(0, 38, 77, 0.12);
            box-shadow: 0 12px 28px -10px rgba(0, 38, 77, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95);
          }
          .metric-item-card:hover {
            transform: translateY(-4px);
            border-color: var(--border-glow);
            box-shadow: 0 18px 36px -14px rgba(0, 210, 255, 0.16);
          }
          @media (max-width: 960px) {
            .metrics-responsive-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 1rem !important;
            }
          }
          @media (max-width: 540px) {
            .metrics-responsive-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 0.85rem !important;
            }
            .metric-item-card {
              padding: 1.25rem 1.1rem !important;
            }
            .metric-item-val {
              font-size: 1.65rem !important;
            }
            .metric-item-lbl {
              font-size: 0.78rem !important;
            }
          }
        `}</style>

        {/* Centered Editorial Header matching reference style */}
        <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.45rem)',
              fontWeight: '800',
              marginBottom: '0.65rem',
              color: 'var(--text-primary)',
            }}
          >
            Enterprise-grade reliability at scale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
            style={{
              color: 'var(--text-secondary)',
              maxWidth: '580px',
              margin: '0 auto',
              fontSize: '0.94rem',
              lineHeight: '1.6',
            }}
          >
            Battle-tested metrics that demonstrate my commitment to 99.9% uptime, scalability, and long-term product success.
          </motion.p>
        </div>

        {/* 4 Clean Minimal Metric Cards */}
        <div className="metrics-responsive-grid">
          {personalData.metrics.map((metric, idx) => (
            <SpotlightCard
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="metric-item-card"
            >
              <div
                className="metric-item-val"
                style={{
                  fontSize: 'clamp(1.85rem, 2.8vw, 2.25rem)',
                  fontWeight: '800',
                  fontFamily: 'Outfit, sans-serif',
                  lineHeight: '1.15',
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                }}
              >
                <AnimatedCounter value={metric.value} />
              </div>
              <div
                className="metric-item-lbl"
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                  fontWeight: '500',
                  lineHeight: '1.45',
                }}
              >
                {metric.label}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
