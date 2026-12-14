import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundMesh from './components/BackgroundMesh';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { ScrollProgressBar, PageTransition } from './components/MotionPrimitives';
import { RouterProvider, useRouter } from './context/RouterContext';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';

function PortfolioShell() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ps_portfolio_theme') || 'dark');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { currentPath } = useRouter();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('ps_portfolio_theme', nextTheme);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage onOpenResume={() => setIsResumeOpen(true)} />;
      case '/projects':
        return <ProjectsPage onSelectProject={(project) => setSelectedProject(project)} />;
      case '/contact':
        return <ContactPage onOpenResume={() => setIsResumeOpen(true)} />;
      case '/':
      default:
        return (
          <HomePage
            onOpenResume={() => setIsResumeOpen(true)}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        );
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Dynamic Background Mesh & Spotlight */}
      <BackgroundMesh />

      {/* Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Routed Content with Smooth Page Transitions */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          <PageTransition key={currentPath} pageKey={currentPath}>
            {renderPage()}
          </PageTransition>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* In-depth Project Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Resume PDF & Print Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Floating Interactive WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <PortfolioShell />
    </RouterProvider>
  );
}
