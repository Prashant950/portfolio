import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, Clock, CheckCircle2, FileText } from 'lucide-react';
import Contact from '../components/Contact';
import { personalData } from '../data/portfolioData';
import { RevealLine } from '../components/MotionPrimitives';
import { useRouter } from '../context/RouterContext';

export default function ContactPage({ onOpenResume }) {
  const { navigate } = useRouter();

  return (
    <div className="page-shell">
      <section className="container">
        {/* Top Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="btn-secondary"
          style={{
            padding: '0.45rem 1rem',
            fontSize: '0.82rem',
            marginBottom: '1.75rem',
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </motion.button>

        {/* Dedicated Editorial Contact Hero */}
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2rem auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="originkit-pill"
            style={{ marginBottom: '0.95rem' }}
          >
            <MessageSquare size={14} />
            <span>DIRECT RECRUITER & CLIENT LINE</span>
          </motion.div>

          <h1
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.05rem)',
              fontWeight: '800',
              lineHeight: '1.18',
              marginBottom: '0.95rem',
            }}
          >
            <RevealLine delay={0.05}>Let's Start a</RevealLine>
            <RevealLine delay={0.14} className="gradient-text">
              Conversation That Ships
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
              marginBottom: '1.5rem',
            }}
          >
            Whether you are an HR / Hiring Manager scheduling an interview or a founder building a new digital product, reach out via the form or instant channels below.
          </motion.p>

          {/* HR Fast-Track Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10b981',
                fontSize: '0.8rem',
                fontWeight: '700',
              }}
            >
              <CheckCircle2 size={14} />
              Immediate Joining Available
            </span>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                background: 'var(--badge-bg)',
                border: '1px solid var(--badge-border)',
                color: 'var(--accent-cyan)',
                fontSize: '0.8rem',
                fontWeight: '700',
              }}
            >
              <Clock size={14} />
              Response Time: &lt; 24 Hours
            </span>

            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="btn-secondary"
                style={{ padding: '0.4rem 0.95rem', fontSize: '0.8rem' }}
              >
                <FileText size={14} />
                <span>View CV ({personalData.experienceYears} Yrs Exp)</span>
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Contact Form & Channels */}
      <Contact hideHeader={true} />
    </div>
  );
}
