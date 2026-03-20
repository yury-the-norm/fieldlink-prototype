import { useState, useEffect } from 'react';

export function useAnnotation() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'm' || e.key === 'M') setIsVisible(v => !v);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return { isVisible, setIsVisible };
}
