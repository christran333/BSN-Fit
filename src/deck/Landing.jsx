import React from 'react';
import { motion } from 'framer-motion';
import { Icon, Mark, EASE } from './ui.jsx';
import { SLIDES } from './slides.jsx';
import './deck.css';

const rise = (d) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: Math.min(d, 0.5), ease: EASE } });

export default function Landing() {
  return (
    <main className="landing">
      <motion.header className="ld-top" {...rise(0)}>
        <span className="ld-brand"><Mark size={28} />Fit Check</span>
        <span className="ld-meta">BSN Sports × ATCM 4341 · Experience Design · Fall 2026</span>
      </motion.header>

      <section className="ld-hero">
        <h1 className="ld-h">
          <motion.span className="line" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>Fit Check</motion.span>
        </h1>
        <motion.p className="ld-sub" {...rise(0.4)}>
          Getting team uniform sizes right the first time. A mobile website, nothing to download, that helps athletes choose their size and gives coaches one roster for the team order.
        </motion.p>
      </section>

      <section className="ld-cards">
        <motion.a href="#/deck/1" className="ld-card dark" {...rise(0.55)} whileHover={{ y: -6 }}>
          <b>The presentation</b>
          <span className="ld-d">{SLIDES.length} slides with the film and live demos. Arrow keys to move, F for full screen.</span>
          <span className="ld-go">Start<Icon.arrow size={26} /></span>
          <span className="ld-art" aria-hidden="true">
            {SLIDES.map((s) => <i key={s.id} className={`t-${s.theme}`} />)}
          </span>
        </motion.a>
        <motion.a href="#/coach" className="ld-card" {...rise(0.65)} whileHover={{ y: -6 }}>
          <b>The product</b>
          <span className="ld-d">The working prototype: coach roster, athlete fit check, text messages and every scenario.</span>
          <span className="ld-go">Open the prototype<Icon.arrow size={26} /></span>
          <span className="ld-phone" aria-hidden="true">
            <span className="ld-ph-row w" /><span className="ld-ph-big">M</span><span className="ld-ph-row" /><span className="ld-ph-row s" /><span className="ld-ph-btn" />
          </span>
        </motion.a>
      </section>

      <motion.footer className="ld-foot" {...rise(0.8)}>
        <span>Seulgi Kim · Dung Nguyen · Christopher Tran</span>
        <span className="ld-links">
          <a href={`${import.meta.env.BASE_URL}deck/fitcheck-film.mp4`} target="_blank" rel="noreferrer">Watch the film</a>
          <a href="#/print">All slides (print / PDF)</a>
        </span>
      </motion.footer>
    </main>
  );
}
