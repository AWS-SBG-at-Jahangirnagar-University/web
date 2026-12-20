import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    const osPref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const manualClass = document.documentElement.classList.contains('reduced-motion');
    return osPref || manualClass;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const manualClass = document.documentElement.classList.contains('reduced-motion');
      setReduced(mediaQuery.matches || manualClass);
    };

    mediaQuery.addEventListener('change', sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      mediaQuery.removeEventListener('change', sync);
      observer.disconnect();
    };
  }, []);

  return reduced;
}
