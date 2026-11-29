import React from 'react';
import { motion } from 'framer-motion';
import { useStatic } from './context.js';

export const EASE = [0.22, 1, 0.36, 1];

/** fade-and-rise entrance; d = delay in seconds after the slide lands */
export function R({ d = 0, y = 28, x = 0, as = 'div', className, style, children, ...rest }) {
  const still = useStatic();
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial={still ? false : { opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.75, delay: 0.12 + d, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** headline that rises in line by line (pass an array of lines) */
export function Head({ lines, className = 'd-h2', d = 0, as = 'h2' }) {
  const still = useStatic();
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            className="line"
            initial={still ? false : { y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.9, delay: 0.1 + d + i * 0.08, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export const Eyebrow = ({ children, d = 0 }) => <R d={d} y={12} className="eyebrow">{children}</R>;

// ── icons: 1.75px line icons, currentColor ─────────────────────
const I = ({ children, size = 40, sw = 1.75 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
export const Icon = {
  search: (p) => <I {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></I>,
  lock: (p) => <I {...p}><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><path d="M12 14.5v2" /></I>,
  clock: (p) => <I {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></I>,
  form: (p) => <I {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 12h6M9 15.5h6M9 19h3" /></I>,
  chat: (p) => <I {...p}><path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /><path d="M20 9.5h.5A1.5 1.5 0 0 1 22 11v5a1.5 1.5 0 0 1-1.5 1.5H20V20l-3-2.5h-4" /></I>,
  ruler: (p) => <I {...p}><path d="M3 16.5 16.5 3l4.5 4.5L7.5 21z" /><path d="m7 12.5 2 2M10 9.5l1.5 1.5M13 6.5l2 2" /></I>,
  sheet: (p) => <I {...p}><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M3.5 9h17M3.5 14.5h17M9.5 4v16M15 4v16" /></I>,
  template: (p) => <I {...p}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></I>,
  store: (p) => <I {...p}><path d="M4 9.5V20h16V9.5" /><path d="M3 9.5 4.5 4h15L21 9.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" /><path d="M10 20v-5h4v5" /></I>,
  person: (p) => <I {...p}><circle cx="12" cy="8" r="3.75" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" /></I>,
  whistle: (p) => <I {...p}><circle cx="9" cy="14" r="5.5" /><path d="M13.5 10.5 21 7v4.5l-6 1" /><path d="M9 8.5V5" /></I>,
  run: (p) => <I {...p}><circle cx="15" cy="4.5" r="2" /><path d="m5 21 4.5-6 3 2.5V22" /><path d="m7.5 11 3.5-3.5 4 2.5 3 4" /><path d="m11 7.5 1.5 6" /></I>,
  family: (p) => <I {...p}><circle cx="7.5" cy="5.5" r="2.25" /><circle cx="15.5" cy="5.5" r="2.25" /><path d="M4.5 21v-6.5L3.5 13a4 4 0 0 1 8 0v8" /><path d="M12.5 13a3 3 0 0 1 6 0v3h-1v5h-4" /><circle cx="20" cy="13.5" r="1.25" /><path d="M18.5 21v-3.5a1.5 1.5 0 0 1 3 0V21" /></I>,
  database: (p) => <I {...p}><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></I>,
  bubble: (p) => <I {...p}><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 20.5 12z" /><path d="M8.5 12.5c1 1 2.2-1 3.5 0s2.5-1 3.5 0" /></I>,
  repeat: (p) => <I {...p}><path d="M17 2.5 20.5 6 17 9.5" /><path d="M3.5 11V9a3 3 0 0 1 3-3h14" /><path d="M7 21.5 3.5 18 7 14.5" /><path d="M20.5 13v2a3 3 0 0 1-3 3h-14" /></I>,
  arrow: (p) => <I {...p}><path d="M4 12h16M14 6l6 6-6 6" /></I>,
  left: (p) => <I {...p}><path d="M15 5l-7 7 7 7" /></I>,
  right: (p) => <I {...p}><path d="M9 5l7 7-7 7" /></I>,
  play: (p) => <I {...p}><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none" /></I>,
  reset: (p) => <I {...p}><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 4v4.5H8" /></I>,
  expand: (p) => <I {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></I>,
  thumb: (p) => <I {...p}><path d="M7.5 10.5v10h-4v-10z" /><path d="M7.5 10.5 11 3.5a2.5 2.5 0 0 1 2.5 2.5v3.5h5.2a2 2 0 0 1 2 2.4l-1.4 7a2 2 0 0 1-2 1.6H7.5" /></I>,
  check: (p) => <I {...p}><path d="m4.5 12.5 5 5 10-11" /></I>,
  badge: (p) => <I {...p}><path d="m12 2.5 2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></I>,
  sound: (p) => <I {...p}><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></I>,
  close: (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18" /></I>,
  camera: (p) => <I {...p}><path d="M3.5 8a2 2 0 0 1 2-2h2l1.5-2h6L16.5 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="3.75" /></I>,
};

export const Mark = ({ size = 40 }) => <img src={`${import.meta.env.BASE_URL}bsn-mark.png`} alt="" width={size} height={size} className="mark" />;
