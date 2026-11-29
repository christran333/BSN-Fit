import React from 'react';
import { motion } from 'framer-motion';
import { useStatic } from './context.js';
import * as Ph from '@phosphor-icons/react';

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


// ── icons: Phosphor (bundled, works offline). Same API as before: <Icon.search size={32} />
const P = (C, extra = {}) => function PhIcon({ size = 40 }) { return <C size={size} weight="regular" aria-hidden="true" {...extra} />; };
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
  reset: P(Ph.ArrowCounterClockwise),
  expand: P(Ph.CornersOut),
  thumb: P(Ph.ThumbsUp),
  check: P(Ph.CheckCircle),
  badge: P(Ph.SealCheck),
  sound: P(Ph.SpeakerHigh),
  close: P(Ph.X),
  camera: P(Ph.Camera),
};

export const Mark = ({ size = 40 }) => <img src={`${import.meta.env.BASE_URL}bsn-mark.png`} alt="" width={size} height={size} className="mark" />;
