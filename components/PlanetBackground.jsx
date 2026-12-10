'use client';

import { useEffect, useRef } from 'react';

export default function PlanetBackground() {
  const bgImgRef = useRef(null);

  useEffect(() => {
    const img = bgImgRef.current;
    if (!img) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let rafId = 0;
    const updateScale = () => {
      rafId = 0;
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, (window.scrollY || 0) / maxS));
      const scale = 1.04 + p * 0.4;
      img.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScale);
    };

    updateScale();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="about-static-bg" aria-hidden="true">
      <img ref={bgImgRef} src="/about-earth-bg.webp" alt="" fetchPriority="high" decoding="async" />
      <div className="about-static-aurora about-static-aurora--cyan" />
      <div className="about-static-aurora about-static-aurora--violet" />
      <div className="about-static-scrim" />
    </div>
  );
}
