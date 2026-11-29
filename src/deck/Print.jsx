import React, { useLayoutEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SLIDES } from './slides.jsx';
import { StaticCtx } from './context.js';
import './deck.css';

// Backup: every slide in its final state, one per page.
// Use the browser's Print → Save as PDF (landscape, no margins, background graphics on).
export default function Print() {
  const [w, setW] = useState(() => Math.min(window.innerWidth - 64, 1920));
  useLayoutEffect(() => {
    const on = () => setW(Math.min(window.innerWidth - 64, 1920));
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const s = w / 1920;
  return (
    <StaticCtx.Provider value={true}>
      <MotionConfig reducedMotion="always">
        <div className="print">
          <div className="print-bar">
            <a href="#/home">‹ Home</a>
            <b>Fit Check · all {SLIDES.length} slides</b>
            <button onClick={() => window.print()}>Print / Save as PDF</button>
          </div>
          {SLIDES.map(({ id, theme, Body }, i) => (
            <div className="print-page" key={id} style={{ width: w, height: 1080 * s }}>
              <section className={`slide theme-${theme}`} style={{ width: 1920, height: 1080, transform: `scale(${s})` }}>
                <Body />
              </section>
              <span className="print-n">{i + 1}</span>
            </div>
          ))}
        </div>
      </MotionConfig>
    </StaticCtx.Provider>
  );
}
