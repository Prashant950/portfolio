import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const RouterContext = createContext(null);

const VALID_ROUTES = ['/', '/about', '/projects', '/contact'];

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return VALID_ROUTES.includes(cleaned) ? cleaned : '/';
}

export function RouterProvider({ children }) {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [activeHash, setActiveHash] = useState(() => window.location.hash || '');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setActiveHash(window.location.hash || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to hash element after route renders, or scroll to top on clean route change
  useEffect(() => {
    if (activeHash) {
      const targetId = activeHash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentPath, activeHash]);

  const navigate = useCallback((to) => {
    const [rawPath, rawHash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const nextHash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${nextPath}${nextHash}`;

    if (window.location.pathname !== nextPath || window.location.hash !== nextHash) {
      window.history.pushState({}, '', fullUrl);
    }

    setCurrentPath(nextPath);
    setActiveHash(nextHash);

    // If staying on the same path with a hash, trigger immediate smooth scroll
    if (nextPath === currentPath && nextHash) {
      const el = document.getElementById(rawHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (nextPath === currentPath && !nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, activeHash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside a RouterProvider');
  }
  return ctx;
}
