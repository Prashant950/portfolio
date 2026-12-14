import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import Projects from '../components/Projects';
import { projects } from '../data/portfolioData';
import { RevealLine } from '../components/MotionPrimitives';
import { useRouter } from '../context/RouterContext';

export default function ProjectsPage({ onSelectProject }) {
  const { navigate } = useRouter();

  return (
    <div className="page-shell">
      <style>{`
        @media (max-width: 640px) {
          .projects-page-back-btn {
            margin-bottom: 1.1rem !important;
          }
          .projects-page-cta-box {
            padding: 1.5rem 1.2rem !important;
          }
        }
      `}</style>
      {/* Dedicated Projects Page Header */}
      <section className="container" style={{ marginBottom: '1.25rem' }}>
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="btn-secondary projects-page-back-btn"
          style={{
            padding: '0.45rem 1rem',
            fontSize: '0.82rem',
            marginBottom: '1.5rem',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </motion.button>

        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 1.25rem auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="originkit-pill"
            style={{ marginBottom: '0.95rem' }}
          >
            <FolderGit2 size={14} />
            <span>COMPLETE ARCHIVE • {projects.length} PROJECTS</span>
          </motion.div>

          <h1
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3rem)',
              fontWeight: '800',
              lineHeight: '1.18',
              marginBottom: '0.85rem',
            }}
          >
            <RevealLine delay={0.05}>All Engineering</RevealLine>
            <RevealLine delay={0.14} className="gradient-text">
              Projects & Deployments
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.98rem',
              lineHeight: '1.65',
              margin: 0,
            }}
          >
            Filter by architecture category or search any technology stack (React, Node.js, Razorpay, WebSockets, AWS) to inspect live builds and technical breakdowns.
          </motion.p>
        </div>
      </section>

      {/* Full Projects Grid with Category & Tech Filters */}
      <Projects
        onSelectProject={onSelectProject}
        isHomePreview={false}
        showFilters={true}
        hideHeader={true}
      />

      {/* Bottom HR CTA Strip */}
      <section className="container" style={{ paddingBottom: '3.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel projects-page-cta-box"
          style={{
            maxWidth: '1160px',
            margin: '0 auto',
            borderRadius: '1.4rem',
            padding: '2.25rem 2rem',
            border: '1px solid var(--border-glow)',
            background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.08) 0%, rgba(0, 112, 243, 0.05) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: '700', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.35rem' }}>
              <Sparkles size={13} />
              <span>LIKE WHAT YOU SEE?</span>
            </div>
            <h3 style={{ fontSize: 'clamp(1.25rem, 2.4vw, 1.65rem)', fontWeight: '800', marginBottom: '0.25rem' }}>
              Looking for an engineer who ships production systems?
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
              Let's discuss how I can contribute to your engineering team or next product launch.
            </p>
          </div>

          <button
            onClick={() => navigate('/contact')}
            className="btn-primary"
            style={{ padding: '0.8rem 1.7rem' }}
          >
            <span>Contact Prashant</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </section>
    </div>
  );
}
