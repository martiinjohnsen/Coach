'use client';

import { useEffect, useRef } from 'react';

export default function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`;
    let seen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        } else if (seen && entry.boundingClientRect.top > 0) {
          // Was seen but is now below viewport again (scrolled back up past it)
          seen = false;
          el.style.opacity = '0';
          el.style.transform = 'translateY(28px)';
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <div ref={ref} style={{ opacity: 0, ...style }}>
      {children}
    </div>
  );
}
