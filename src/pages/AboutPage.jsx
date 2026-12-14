import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Download,
  CheckCircle2,
  MapPin,
  Cpu,
  ShieldCheck,
  Zap,
  Layers,
  Briefcase,
  Code2,
  Rocket
} from 'lucide-react';
import { personalData } from '../data/portfolioData';
import BentoHighlights from '../components/BentoHighlights';
import MetricsBar from '../components/MetricsBar';
import { RevealLine, SpotlightCard, TechMarquee } from '../components/MotionPrimitives';
import { useRouter } from '../context/RouterContext';

export default function AboutPage({ onOpenResume }) {
  const { navigate } = useRouter();

  const principles = [
    {
      icon: <Zap size={20} color="#00d2ff" />,
      title: 'Performance-Obsessed',
      desc: 'Sub-120ms API responses, indexed MongoDB pipelines, and 60fps interactive React interfaces.',
      accent: '#00d2ff',
    },
    {
      icon: <ShieldCheck size={20} color="#10b981" />,
      title: 'Security by Design',
      desc: 'JWT + OTP authentication, strict RBAC permissions, encrypted payloads, and presigned AWS S3 flows.',
      accent: '#10b981',
    },
    {
      icon: <Layers size={20} color="#a855f7" />,
      title: 'Clean, Modular Scale',
      desc: 'Reusable component libraries, decoupled REST microservices, and maintainable TypeScript/ES6+ codebases.',
      accent: '#a855f7',
    },
    {
      icon: <Rocket size={20} color="#f59e0b" />,
      title: 'Product Ownership',
      desc: 'From Figma wireframe to production CI/CD on Vercel/AWS — shipping business impact on day one.',
      accent: '#f59e0b',
    },
  ];

  const recruiterHighlights = [
    { label: 'Current Role', value: 'Full Stack Engineer @ AIVIQONE' },
    { label: 'Experience', value: '3+ Years Production MERN' },
    { label: 'Joining Notice', value: 'Immediate / Flexible' },
    { label: 'Work Mode', value: 'Remote / On-site India' },
  ];

  return (
    <div className="page-shell">
      <style>{`
        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap: 3rem;
          align-items: center;
          margin-bottom: 3.5rem;
        }
        .about-portrait-frame {
          height: 380px;
        }
        .about-principles-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }
        .about-snapshot-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.85rem;
        }
        @media (max-width: 992px) {
          .about-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .about-principles-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .about-snapshot-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .about-portrait-frame {
            height: 290px !important;
          }
          .about-cta-banner {
            padding: 1.5rem 1.25rem !important;
          }
          .about-principles-grid,
          .about-snapshot-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Top Editorial About Hero */}
      <section className="container">
        <div className="about-hero-grid">
          {/* Left Narrative */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="originkit-pill"
              style={{ marginBottom: '1.1rem' }}
            >
              <Sparkles size={14} />
              <span>ABOUT PRASHANT KUMAR SINGH</span>
            </motion.div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                fontWeight: '800',
                lineHeight: '1.18',
                marginBottom: '1.25rem',
              }}
            >
              <RevealLine delay={0.05}>Engineering Digital</RevealLine>
              <RevealLine delay={0.14} className="gradient-text">
                Products That Scale
              </RevealLine>
              <RevealLine delay={0.22} style={{ color: 'var(--accent-cyan)' }}>
                & Delight Users.
              </RevealLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                marginBottom: '1.15rem',
              }}
            >
              I am <strong style={{ color: 'var(--text-primary)' }}>{personalData.name}</strong>, a
              Full-Stack Engineer & MERN Specialist based in Uttar Pradesh, India. Over the past{' '}
              <strong style={{ color: 'var(--accent-cyan)' }}>3+ years</strong>, I have architected
              and shipped production SaaS CRMs, fintech & mobility booking platforms, verified
              social communities, and React Native mobile apps.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.4 }}
              style={{
                fontSize: '0.96rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                marginBottom: '1.75rem',
              }}
            >
              My focus goes beyond writing code that works—I craft resilient backend systems
              (Node.js, Express, MongoDB, AWS S3, Razorpay) paired with studio-grade, responsive UIs
              that convert users and make engineering teams proud.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.5rem' }}
            >
              <button
                onClick={() => navigate('/contact')}
                className="btn-primary"
                style={{ padding: '0.8rem 1.7rem', fontSize: '0.94rem' }}
              >
                <span>Hire / Contact Me</span>
                <ArrowRight size={17} />
              </button>

              <button
                onClick={onOpenResume}
                className="btn-secondary"
                style={{ padding: '0.8rem 1.5rem', fontSize: '0.94rem' }}
              >
                <Download size={17} />
                <span>View CV</span>
              </button>

              <button
                onClick={() => navigate('/projects')}
                className="btn-secondary"
                style={{ padding: '0.8rem 1.4rem', fontSize: '0.94rem' }}
              >
                <Code2 size={17} />
                <span>Explore All Projects</span>
              </button>
            </motion.div>

            {/* Availability strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', fontWeight: '600' }}>
                <CheckCircle2 size={15} /> {personalData.status}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} color="var(--accent-cyan)" /> {personalData.location}
              </span>
            </div>
          </div>

          {/* Right Portrait & Quick Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <SpotlightCard
              className="glass-panel"
              style={{
                borderRadius: '1.5rem',
                padding: '1rem',
                border: '1px solid var(--border-glow)',
                background: 'var(--bg-card)',
              }}
            >
              <div
                className="about-portrait-frame"
                style={{
                  position: 'relative',
                  borderRadius: '1.1rem',
                  overflow: 'hidden',
                  background: '#080d1a',
                  marginBottom: '1rem',
                }}
              >
                <img
                  src="/prashant_photo.png"
                  alt="Prashant Kumar Singh"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 42%',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 55%, rgba(3, 7, 18, 0.9) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '0.85rem',
                    left: '0.85rem',
                    right: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '1.05rem', color: '#ffffff' }}>
                      {personalData.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: '600' }}>
                      {personalData.title}
                    </div>
                  </div>
                  <span className="pulse-dot" />
                </div>
              </div>

              {/* Recruiter quick facts */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                <div style={{ padding: '0.7rem 0.85rem', borderRadius: '0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>Degree</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-primary)' }}>B.Tech (CSE)</div>
                </div>
                <div style={{ padding: '0.7rem 0.85rem', borderRadius: '0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>Availability</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#10b981' }}>Immediate Joiner</div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Recruiter Fast-Track Snapshot Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel about-snapshot-grid"
          style={{
            borderRadius: '1.25rem',
            padding: '1.25rem',
            marginBottom: '2.5rem',
            border: '1px solid var(--border-color)',
          }}
        >
          {recruiterHighlights.map((item) => (
            <div
              key={item.label}
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '0.85rem',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Metrics & Tech Marquee */}
      <MetricsBar />
      <div style={{ margin: '1.5rem 0' }}>
        <TechMarquee />
      </div>

      {/* Engineering Principles */}
      <section className="container" style={{ padding: '3.5rem 0 1.5rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="originkit-pill" style={{ marginBottom: '0.85rem' }}>
            <Cpu size={14} />
            <span>ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: '800', marginBottom: '0.5rem' }}>
            How I <span className="gradient-text">Build & Deliver</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto', fontSize: '0.94rem' }}>
            Core engineering standards I bring to every product team and client engagement.
          </p>
        </div>

        <div className="about-principles-grid">
          {principles.map((item, i) => (
            <SpotlightCard
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              spotlightColor={`${item.accent}22`}
              className="glass-panel"
              style={{
                borderRadius: '1.15rem',
                padding: '1.5rem',
                border: '1px solid var(--border-color)',
              }}
            >
              <div
                style={{
                  width: '2.65rem',
                  height: '2.65rem',
                  borderRadius: '0.75rem',
                  background: `${item.accent}18`,
                  border: `1px solid ${item.accent}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}
              >
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.08rem', fontWeight: '800', marginBottom: '0.45rem', color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                {item.desc}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Architecture Bento Highlights */}
      <BentoHighlights />

      {/* Bottom HR Conversion Banner */}
      <section className="container" style={{ paddingBottom: '3rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel about-cta-banner"
          style={{
            borderRadius: '1.5rem',
            padding: '2.5rem 2rem',
            border: '1px solid var(--border-glow)',
            background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.1) 0%, rgba(0, 112, 243, 0.06) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div style={{ maxWidth: '620px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', fontWeight: '700', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              <Briefcase size={14} />
              <span>HIRING OR COLLABORATING?</span>
            </div>
            <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: '800', marginBottom: '0.45rem' }}>
              Let's turn your engineering roadmap into shipped reality.
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: 0 }}>
              Available for Full-Stack Engineer / MERN Developer interviews and immediate onboarding.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/contact')} className="btn-primary">
              <span>Schedule a Chat</span>
              <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate('/#experience')} className="btn-secondary">
              <span>View Work Experience</span>
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
