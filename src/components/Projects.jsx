import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Sparkles,
  Info,
  Clock,
  ArrowRight,
  Search,
  Layers,
  X
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projects } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { useRouter } from '../context/RouterContext';

export default function Projects({
  onSelectProject,
  isHomePreview = false,
  limit = null,
  showFilters = true,
  hideHeader = false,
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { navigate } = useRouter();

  const categories = useMemo(() => {
    const counts = {
      All: projects.length,
      'Full Stack': projects.filter((p) => p.category === 'Full Stack').length,
      'Web Apps': projects.filter((p) => p.category === 'Web Apps').length,
    };
    return [
      { label: 'All', count: counts.All },
      { label: 'Full Stack', count: counts['Full Stack'] },
      { label: 'Web Apps', count: counts['Web Apps'] },
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    let list = projects;

    if (!isHomePreview && showFilters) {
      if (activeFilter !== 'All') {
        list = list.filter((p) => p.category === activeFilter);
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        list = list.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.badge.toLowerCase().includes(q) ||
            p.techStack.some((t) => t.toLowerCase().includes(q))
        );
      }
    }

    if (limit && typeof limit === 'number') {
      return list.slice(0, limit);
    }
    return list;
  }, [activeFilter, searchQuery, isHomePreview, showFilters, limit]);

  const getBadgeStyle = (badge) => {
    const text = (badge || '').toLowerCase();
    if (text.includes('coming soon')) {
      return {
        background: 'rgba(236, 72, 153, 0.14)',
        borderColor: 'rgba(236, 72, 153, 0.45)',
        color: '#f472b6',
      };
    }
    if (text.includes('astrology') || text.includes('vedic')) {
      return {
        background: 'rgba(245, 158, 11, 0.14)',
        borderColor: 'rgba(245, 158, 11, 0.45)',
        color: '#fbbf24',
      };
    }
    if (text.includes('real estate') || text.includes('proptech')) {
      return {
        background: 'rgba(16, 185, 129, 0.12)',
        borderColor: 'rgba(16, 185, 129, 0.38)',
        color: '#10b981',
      };
    }
    if (text.includes('retail') || text.includes('manufacturing')) {
      return {
        background: 'rgba(245, 158, 11, 0.14)',
        borderColor: 'rgba(245, 158, 11, 0.42)',
        color: '#f59e0b',
      };
    }
    if (text.includes('ai') || text.includes('cloud')) {
      return {
        background: 'rgba(59, 130, 246, 0.14)',
        borderColor: 'rgba(59, 130, 246, 0.42)',
        color: '#60a5fa',
      };
    }
    if (text.includes('interior') || text.includes('architecture')) {
      return {
        background: 'rgba(234, 179, 8, 0.14)',
        borderColor: 'rgba(234, 179, 8, 0.45)',
        color: '#fbbf24',
      };
    }
    if (text.includes('saas') || text.includes('enterprise')) {
      return {
        background: 'rgba(0, 210, 255, 0.12)',
        borderColor: 'rgba(0, 210, 255, 0.35)',
        color: '#00d2ff',
      };
    }
    if (text.includes('service')) {
      return {
        background: 'rgba(245, 158, 11, 0.12)',
        borderColor: 'rgba(245, 158, 11, 0.35)',
        color: '#f59e0b',
      };
    }
    if (text.includes('dating') || text.includes('social') || text.includes('smm')) {
      return {
        background: 'rgba(244, 63, 94, 0.12)',
        borderColor: 'rgba(244, 63, 94, 0.35)',
        color: '#f43f5e',
      };
    }
    if (text.includes('mobility') || text.includes('fintech')) {
      return {
        background: 'rgba(16, 185, 129, 0.12)',
        borderColor: 'rgba(16, 185, 129, 0.35)',
        color: '#10b981',
      };
    }
    if (text.includes('commerce') || text.includes('iot')) {
      return {
        background: 'rgba(168, 85, 247, 0.12)',
        borderColor: 'rgba(168, 85, 247, 0.35)',
        color: '#a855f7',
      };
    }
    if (text.includes('privacy') || text.includes('utility')) {
      return {
        background: 'rgba(20, 184, 166, 0.12)',
        borderColor: 'rgba(20, 184, 166, 0.35)',
        color: '#14b8a6',
      };
    }
    return {
      background: 'rgba(56, 189, 248, 0.12)',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      color: '#38bdf8',
    };
  };

  return (
    <section
      id="projects"
      className={hideHeader ? undefined : 'section-band'}
      style={{ padding: hideHeader ? '0.5rem 0 4rem 0' : '4.75rem 0', position: 'relative' }}
    >
      <div className="container">
        <style>{`
          .projects-responsive-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr));
            gap: 1.5rem;
            max-width: 1160px;
            margin: 0 auto;
          }
          .project-card-glass {
            border-top-left-radius: 0 !important;
            border-top-right-radius: 0 !important;
            border-bottom-left-radius: 0.85rem !important;
            border-bottom-right-radius: 0.85rem !important;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            border: 1px solid var(--border-color);
            background: var(--bg-card);
            position: relative;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.35s ease;
          }
          .project-card-glass:hover {
            transform: translateY(-5px);
            border-color: var(--border-glow);
            box-shadow: 0 22px 44px -14px rgba(0, 210, 255, 0.2);
          }
          .project-card-image-wrapper {
            position: relative;
            width: 100%;
            aspect-ratio: 2.15 / 1;
            overflow: hidden;
            border-top-left-radius: 0 !important;
            border-top-right-radius: 0 !important;
            background: #0b0f19;
            border-bottom: 1px solid var(--border-subtle);
          }
          .project-card-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center center;
            border-top-left-radius: 0 !important;
            border-top-right-radius: 0 !important;
            transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .project-card-glass:hover .project-card-image {
            transform: scale(1.05);
          }
          .project-hover-pill {
            position: absolute;
            top: 0.65rem;
            right: 0.65rem;
            padding: 0.28rem 0.6rem;
            border-radius: 9999px;
            background: rgba(3, 7, 18, 0.78);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(56, 189, 248, 0.35);
            color: #ffffff;
            font-size: 0.7rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            opacity: 0;
            transform: translateY(-6px);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            pointer-events: none;
          }
          .project-card-glass:hover .project-hover-pill {
            opacity: 1;
            transform: translateY(0);
          }
          .project-card-body {
            padding: 1.05rem 1.2rem 0.95rem 1.2rem;
            flex: 1;
            display: flex;
            flex-direction: column;
          }
          .project-card-title {
            font-size: clamp(1.04rem, 2.6vw, 1.15rem);
            font-weight: 800;
            margin-bottom: 0.25rem;
            line-height: 1.3;
            color: var(--text-primary);
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .project-card-subtitle {
            font-size: 0.8rem;
            color: var(--text-muted);
            font-weight: 600;
            margin-bottom: 0.55rem;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .project-card-desc {
            font-size: 0.84rem;
            color: var(--text-secondary);
            line-height: 1.55;
            margin-bottom: 0.85rem;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .project-card-footer {
            padding: 0.75rem 1.15rem;
            border-top: 1px solid var(--border-subtle);
            background: var(--card-footer-bg);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
          }
          .project-btn-details {
            height: 36px;
            padding: 0 0.9rem;
            font-size: 0.8rem;
            font-weight: 600;
            border-radius: 0.55rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.35rem;
            white-space: nowrap;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .project-btn-group-right {
            display: flex;
            align-items: center;
            gap: 0.45rem;
          }
          .project-btn-github {
            width: 36px;
            height: 36px;
            border-radius: 0.55rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            color: var(--text-primary) !important;
            text-decoration: none;
            transition: all 0.2s ease;
          }
          .project-btn-live {
            height: 36px;
            padding: 0 0.95rem;
            font-size: 0.8rem;
            font-weight: 700;
            border-radius: 0.55rem;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.35rem;
            white-space: nowrap;
            text-decoration: none;
            transition: all 0.2s ease;
          }
          .projects-filter-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.85rem;
            max-width: 1160px;
            margin: 0 auto 2rem auto;
            padding: 0.7rem 0.95rem;
            border-radius: 1rem;
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
          }
          .projects-filter-pills {
            display: flex;
            align-items: center;
            gap: 0.35rem;
            flex-wrap: wrap;
          }
          .projects-filter-pill-btn {
            position: relative;
            padding: 0.45rem 0.92rem;
            border-radius: 9999px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            border: 1px solid transparent;
            background: transparent;
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            white-space: nowrap;
            transition: color 0.2s ease;
            z-index: 1;
          }
          .projects-search-box {
            position: relative;
            width: 270px;
            flex-shrink: 0;
          }
          .projects-search-input {
            width: 100%;
            height: 40px;
            padding: 0 2.15rem 0 2.3rem;
            border-radius: 9999px;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-size: 0.84rem;
            outline: none;
            transition: border-color 0.2s ease;
          }
          .projects-search-input:focus {
            border-color: var(--accent-cyan);
          }
          @media (max-width: 768px) {
            .projects-filter-bar {
              flex-direction: column;
              align-items: stretch;
              gap: 0.7rem;
              padding: 0.75rem;
              margin-bottom: 1.5rem;
            }
            .projects-filter-pills {
              justify-content: space-between;
              flex-wrap: nowrap;
              overflow-x: auto;
              scrollbar-width: none;
              gap: 0.3rem;
            }
            .projects-filter-pills::-webkit-scrollbar {
              display: none;
            }
            .projects-filter-pill-btn {
              flex: 1 0 auto;
              justify-content: center;
              padding: 0.42rem 0.72rem;
              font-size: 0.78rem;
            }
            .projects-search-box {
              width: 100%;
            }
          }
          @media (max-width: 640px) {
            .projects-responsive-grid {
              grid-template-columns: 1fr !important;
              gap: 1.15rem !important;
            }
            .project-card-body {
              padding: 0.95rem 1rem 0.85rem 1rem !important;
            }
            .project-card-footer {
              padding: 0.7rem 0.9rem !important;
              gap: 0.4rem !important;
            }
            .project-btn-details {
              height: 36px !important;
              flex: 1 !important;
              min-width: 0 !important;
              padding: 0 0.5rem !important;
              font-size: 0.79rem !important;
            }
            .project-btn-group-right {
              flex: 1.35 !important;
              min-width: 0 !important;
              gap: 0.35rem !important;
            }
            .project-btn-github {
              width: 36px !important;
              height: 36px !important;
            }
            .project-btn-live {
              height: 36px !important;
              flex: 1 !important;
              min-width: 0 !important;
              padding: 0 0.55rem !important;
              font-size: 0.79rem !important;
            }
          }
          @media (max-width: 360px) {
            .projects-filter-pill-btn {
              padding: 0.38rem 0.55rem;
              font-size: 0.74rem;
            }
            .project-card-footer {
              padding: 0.65rem 0.75rem !important;
              gap: 0.3rem !important;
            }
            .project-btn-details,
            .project-btn-live {
              padding: 0 0.4rem !important;
              font-size: 0.74rem !important;
            }
            .project-btn-github {
              width: 34px !important;
              height: 34px !important;
            }
          }
        `}</style>

        {/* Section Header (shown on Home) */}
        {!hideHeader && (
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="originkit-pill"
              style={{ marginBottom: '0.85rem' }}
            >
              <Sparkles size={14} />
              <span>PORTFOLIO SHOWCASE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.45rem)', fontWeight: '800', marginBottom: '0.65rem' }}
            >
              Featured <span className="gradient-text">Engineering Projects</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto', fontSize: '0.94rem', lineHeight: '1.6' }}
            >
              Production web and mobile applications with live deployments, real-time architectures, payment gateways, and custom backend systems.
            </motion.p>
          </div>
        )}

        {/* Filter Categories + Search Bar (Dedicated Projects Page) */}
        {!isHomePreview && showFilters && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="projects-filter-bar"
          >
            <div className="projects-filter-pills">
              {categories.map((cat) => {
                const isActive = activeFilter === cat.label;
                return (
                  <button
                    key={cat.label}
                    onClick={() => setActiveFilter(cat.label)}
                    className="projects-filter-pill-btn"
                    style={{
                      color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '9999px',
                          background: 'var(--btn-primary-bg)',
                          boxShadow: '0 4px 16px rgba(0, 210, 255, 0.28)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    <span>{cat.label}</span>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: '700',
                        padding: '0.06rem 0.42rem',
                        borderRadius: '9999px',
                        background: isActive ? 'rgba(255,255,255,0.22)' : 'var(--badge-bg)',
                        color: isActive ? '#ffffff' : 'var(--accent-cyan)',
                      }}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Search Input */}
            <div className="projects-search-box">
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tech (React, Razorpay...)"
                aria-label="Search projects by title or technology"
                className="projects-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '0.7rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-panel"
            style={{
              maxWidth: '520px',
              margin: '2rem auto',
              padding: '2.25rem 1.5rem',
              borderRadius: '1.25rem',
              textAlign: 'center',
            }}
          >
            <Layers size={32} color="var(--accent-cyan)" style={{ margin: '0 auto 0.75rem auto' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.4rem' }}>
              No matching projects found
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Try clearing your search keyword or switching category filter.
            </p>
            <button
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="btn-primary"
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.85rem' }}
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="projects-responsive-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const badgeStyle = getBadgeStyle(project.badge);
                return (
                  <SpotlightCard
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.32, delay: Math.min(index * 0.04, 0.25) }}
                    className="glass-panel project-card-glass"
                  >
                    {/* Top Image Preview Banner */}
                    {project.image ? (
                      <div className="project-card-image-wrapper">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="project-card-image"
                          loading="lazy"
                        />
                        {!project.isComingSoon && project.liveUrl && project.liveUrl !== '#' && (
                          <span className="project-hover-pill">
                            <span>Live Ready</span>
                            <ExternalLink size={11} />
                          </span>
                        )}
                      </div>
                    ) : (
                      <div
                        style={{
                          height: '140px',
                          background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.1) 0%, rgba(0, 112, 243, 0.15) 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderBottom: '1px solid var(--border-subtle)',
                        }}
                      >
                        <FolderGit2 size={36} color="var(--accent-cyan)" opacity={0.65} />
                      </div>
                    )}

                    {/* Compact Card Content Body (Full details in Details modal) */}
                    <div className="project-card-body">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <span style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {project.category}
                        </span>
                      </div>

                      <h3 className="project-card-title" title={project.title}>
                        {project.title}
                      </h3>
                      <h4 className="project-card-subtitle" title={project.subtitle}>
                        {project.subtitle}
                      </h4>

                      <p className="project-card-desc">
                        {project.description}
                      </p>

                      {/* Badge at Bottom */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: '700',
                            padding: '0.22rem 0.68rem',
                            borderRadius: '9999px',
                            border: `1px solid ${badgeStyle.borderColor}`,
                            background: badgeStyle.background,
                            color: badgeStyle.color,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: badgeStyle.color, display: 'inline-block' }} />
                          {project.badge}
                        </span>
                      </div>
                    </div>

                    {/* Card Footer & Action Buttons */}
                    <div className="project-card-footer">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="btn-secondary project-btn-details"
                      >
                        <Info size={14} />
                        <span>Details</span>
                      </button>

                      <div className="project-btn-group-right">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-secondary project-btn-github"
                          title="View GitHub Source"
                        >
                          <GithubIcon size={16} />
                        </a>

                        {project.isComingSoon ? (
                          <button
                            onClick={() => onSelectProject(project)}
                            className="project-btn-live"
                            style={{
                              background: 'rgba(236, 72, 153, 0.15)',
                              border: '1px solid rgba(236, 72, 153, 0.45)',
                              color: '#f472b6',
                              cursor: 'pointer',
                              padding: '0 0.8rem',
                            }}
                            title="View upcoming details"
                          >
                            <Clock size={13} />
                            <span>Coming Soon</span>
                          </button>
                        ) : project.liveUrl && project.liveUrl !== '#' ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary project-btn-live"
                            title={`Open live website: ${project.title}`}
                          >
                            <span>Live Demo</span>
                            <ExternalLink size={13} />
                          </a>
                        ) : (
                          <button
                            onClick={() => onSelectProject(project)}
                            className="btn-secondary project-btn-live"
                            style={{ cursor: 'pointer' }}
                            title="Preview project details"
                          >
                            <span>Preview</span>
                            <Info size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Home Preview CTA: View All Projects Button */}
        {isHomePreview && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              marginTop: '2.75rem',
              textAlign: 'center',
            }}
          >
            <button
              onClick={() => navigate('/projects')}
              className="btn-primary"
              style={{
                padding: '0.85rem 2rem',
                fontSize: '0.96rem',
                fontWeight: '700',
                gap: '0.6rem',
              }}
            >
              <span>View All Projects</span>
              <span
                style={{
                  padding: '0.14rem 0.52rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  fontSize: '0.76rem',
                  fontWeight: '800',
                }}
              >
                {projects.length}
              </span>
              <ArrowRight size={18} />
            </button>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Explore all {projects.length} production deployments with category & tech stack filters
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
