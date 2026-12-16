'use client';

import { useEffect } from 'react';

/**
 * The page's original inline <script> blocks, now files in public/js.
 *
 * They are classic scripts that share one global scope and depend on each
 * other — 05 calls a function 00 defines — so they must run in order, and
 * only once the markup is in the DOM. Each is appended and awaited before
 * the next, which guarantees that order.
 */
const SCRIPTS = [
  'js/00-block-00.js',
  'js/01-block-01.js',
  'js/02-block-02.js',
  'js/03-block-03.js',
  'js/04-eco-script.js',
  'js/05-block-05.js',
];

export default function LegacyScripts() {
  useEffect(() => {
    let cancelled = false;
    const added: HTMLScriptElement[] = [];

    const load = (src: string) =>
      new Promise<void>((resolve) => {
        const el = document.createElement('script');
        el.src = src;
        el.async = false;
        el.dataset.legacy = 'williez';
        el.onload = () => resolve();
        el.onerror = () => {
          console.error('[williez] failed to load', src);
          resolve();
        };
        document.body.appendChild(el);
        added.push(el);
      });

    (async () => {
      for (const src of SCRIPTS) {
        if (cancelled) return;
        await load(src);
      }
    })();

    return () => {
      cancelled = true;
      added.forEach((el) => el.remove());
    };
  }, []);

  return null;
}
