'use client';

import { useEffect, useState, type ComponentType } from 'react';

const EVENTS = ['pointerdown', 'pointermove', 'touchstart', 'scroll', 'keydown'] as const;

/* Downloads and starts the canvas only after the page has loaded.
   Desktop/tablet: 1.2s after load. Phones: 5s after load. Any interaction starts it sooner. */
export default function CanvasLoader() {
  const [Canvas, setCanvas] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;

    const clear = () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', arm);
      EVENTS.forEach((e) => window.removeEventListener(e, load));
    };

    function load() {
      clear();
      import('./canvas').then((m) => {
        if (!cancelled) setCanvas(() => m.default);
      });
    }

    function arm() {
      const wide = window.matchMedia('(min-width: 768px)').matches;
      timer = window.setTimeout(load, wide ? 1200 : 5000);
      EVENTS.forEach((e) => window.addEventListener(e, load, { passive: true }));
    }

    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });

    return () => {
      cancelled = true;
      clear();
    };
  }, []);

  return Canvas ? <Canvas /> : null;
}
