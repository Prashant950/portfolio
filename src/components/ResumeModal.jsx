import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';

const CV_PDF_URL = '/Prashant_Kumar_Singh_Resume.pdf';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="resume-modal-overlay"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 110,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          background: 'rgba(3, 7, 18, 0.88)',
          backdropFilter: 'blur(16px)',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="resume-modal-card"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '960px',
            height: '90vh',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '1.15rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-glow)',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.75)',
            overflow: 'hidden',
          }}
        >
          {/* Modal Header Bar */}
          <div
            className="resume-modal-header"
            style={{
              padding: '0.9rem 1.35rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              background: 'var(--bg-primary)',
              flexShrink: 0,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span className="pulse-dot" />
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: 0, color: 'var(--text-primary)' }}>
                  Prashant Kumar Singh — Curriculum Vitae
                </h3>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  Official CV Document (PDF)
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <a
                href={CV_PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{
                  padding: '0.48rem 0.95rem',
                  fontSize: '0.82rem',
                  borderRadius: '0.6rem',
                }}
              >
                <ExternalLink size={14} />
                <span>Open Full PDF</span>
              </a>

              <a
                href={CV_PDF_URL}
                download="Prashant_Kumar_Singh_Resume.pdf"
                className="btn-primary"
                style={{
                  padding: '0.48rem 1rem',
                  fontSize: '0.82rem',
                  borderRadius: '0.6rem',
                }}
              >
                <Download size={14} />
                <span>Download CV</span>
              </a>

              <button
                onClick={onClose}
                aria-label="Close CV Preview"
                style={{
                  width: '2.2rem',
                  height: '2.2rem',
                  borderRadius: '50%',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Exact Original PDF CV Viewer */}
          <div
            style={{
              flex: 1,
              width: '100%',
              background: '#0b0f19',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <iframe
              src={`${CV_PDF_URL}#view=FitH`}
              title="Prashant Kumar Singh CV"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                display: 'block',
              }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
