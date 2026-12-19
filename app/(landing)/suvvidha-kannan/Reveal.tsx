'use client';

import { useEffect } from 'react';

/** Fades sections in as they scroll into view, and counts the numbers up. */
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('sk-js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-r]'));
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const start = Number(el.dataset.from ?? 0);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(start + (end - start) * e));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          el.classList.add('in');
          el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));

    const nav = document.querySelector('.sk-nav');
    const onScroll = () => nav?.classList.toggle('stuck', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}
