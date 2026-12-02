import React from 'react';
import { motion } from 'framer-motion';
import { useStatic } from './context.js';
import * as Ph from '@phosphor-icons/react';

export const EASE = [0.22, 1, 0.36, 1];

/** One timing system for the whole deck. Every entrance on a slide starts
    as the slide lands (it fades in over ~0.26s) and the last one starts by ~0.9s, so a
    slide arrives as one movement instead of pieces trickling in.
    `d` values in the slides are relative order (0, 0.1, 0.3 … up to ~2.5). */
export const at = (d = 0) => 0.08 + Math.min(Math.max(d, 0), 2.5) * 0.28;
export const DUR = 0.6;

/** fade and a short rise; never clips its content */
export function R({ d = 0, y = 16, x = 0, as = 'div', className, style, children, ...rest }) {
  const still = useStatic();
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial={still ? false : { opacity: 0, y: Math.sign(y) * Math.min(Math.abs(y), 16), x: Math.sign(x) * Math.min(Math.abs(x), 16) }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: DUR, delay: at(d), ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** headline, one line per entry; lines fade up together with a tiny stagger */
export function Head({ lines, className = 'd-h2', d = 0, as = 'h2' }) {
  const still = useStatic();
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <motion.span
          className="line"
          key={i}
          initial={still ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR + 0.1, delay: at(d) + i * 0.06, ease: EASE }}
        >
          {l}
        </motion.span>
      ))}
    </Tag>
  );
}

// ── icons: Phosphor (bundled, works offline). Same API as before: <Icon.search size={32} />
const P = (C, extra = {}) => function PhIcon({ size = 40 }) { return <C size={size} weight="light" aria-hidden="true" {...extra} />; };
export const Icon = {
  search: P(Ph.MagnifyingGlass),
  lock: P(Ph.LockSimple),
  clock: P(Ph.Clock),
  form: P(Ph.ListChecks),
  chat: P(Ph.ChatsCircle),
  ruler: P(Ph.Ruler),
  sheet: P(Ph.Table),
  template: P(Ph.SquaresFour),
  store: P(Ph.Storefront),
  person: P(Ph.User),
  whistle: P(Ph.Clipboard),
  run: P(Ph.PersonSimpleRun),
  family: P(Ph.UsersThree),
  database: P(Ph.TShirt),
  bubble: P(Ph.ChatCircleDots),
  repeat: P(Ph.ArrowsClockwise),
  arrow: P(Ph.ArrowRight),
  left: P(Ph.CaretLeft),
  right: P(Ph.CaretRight),
  play: P(Ph.Play, { weight: 'fill' }),
  pause: P(Ph.Pause, { weight: 'fill' }),
  mail: P(Ph.EnvelopeSimple),
  history: P(Ph.ClockCounterClockwise),
  userPlus: P(Ph.UserPlus),
  idCard: P(Ph.IdentificationCard),
  plant: P(Ph.Plant),
  reset: P(Ph.ArrowCounterClockwise),
  expand: P(Ph.CornersOut),
  thumb: P(Ph.ThumbsUp),
  check: P(Ph.CheckCircle),
  badge: P(Ph.SealCheck),
  sound: P(Ph.SpeakerHigh),
  close: P(Ph.X),
  camera: P(Ph.Camera),
  tshirt: P(Ph.TShirt),
  tap: P(Ph.HandTap),
  explain: P(Ph.ChatCenteredText),
  confirm: P(Ph.CheckCircle),
  body: P(Ph.PersonArmsSpread, { weight: 'thin' }),
  phone: P(Ph.DeviceMobile),
  warn: P(Ph.WarningCircle),
};

export const Mark = ({ size = 40 }) => <img src={`${import.meta.env.BASE_URL}bsn-mark.png`} alt="" width={size} height={size} className="mark" />;
