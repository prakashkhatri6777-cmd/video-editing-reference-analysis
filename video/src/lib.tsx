import React from 'react';
import {Img, interpolate, spring, staticFile, Easing} from 'remotion';
import timing from './timing.json';
import {LOGOS} from './logos';
import '@fontsource/mukta/500.css';
import '@fontsource/mukta/700.css';
import '@fontsource/mukta/800.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/allura/400.css';

export const FPS = 30;
export const W = 1080;
export const H = 1920;

// ---------- palette (Ref A "Neon-Red Explainer") ----------
export const C = {
  black: '#070607',
  red: '#E0405A',
  redDeep: '#B8283F',
  white: '#FFFFFF',
  soft: 'rgba(255,255,255,0.72)',
  cardFill: 'linear-gradient(180deg, rgba(224,64,90,0.30) 0%, rgba(184,40,63,0.14) 100%)',
  cardBorder: 'rgba(255,255,255,0.38)',
};
export const F = {
  ne: '"Mukta", sans-serif',
  head: '"Bebas Neue", "Mukta", sans-serif',
  ui: '"Montserrat", "Mukta", sans-serif',
  script: '"Allura", cursive',
};

// ---------- timing ----------
export type Word = {w: string; s: number; e: number};
export const WORDS: Word[] = timing.words as Word[];
const clean = (s: string) => s.replace(/[,।!?]/g, '');
/** start time (s) of the first word containing `w` at or after `after` seconds */
export const at = (w: string, after = 0): number => {
  const x = WORDS.find((o) => o.s >= after - 0.01 && clean(o.w).includes(w));
  if (!x) throw new Error(`timing: word "${w}" not found after ${after}`);
  return x.s;
};

// ---------- animation helpers (t = seconds) ----------
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lin = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const easeOut = (x: number) => Easing.out(Easing.cubic)(clamp01(x));
export const pop = (t: number, t0: number, stiff = 210) =>
  t < t0 ? 0 : spring({frame: (t - t0) * FPS, fps: FPS, config: {damping: 11, stiffness: stiff, mass: 0.7}});
/** style for a pop-in element: overshoot scale + quick fade */
export const popStyle = (t: number, t0: number): React.CSSProperties => {
  const p = pop(t, t0);
  return {opacity: clamp01((t - t0) / 0.08), transform: `scale(${interpolate(p, [0, 1], [0.4, 1])})`};
};
export const riseStyle = (t: number, t0: number, dist = 50, dur = 0.35): React.CSSProperties => {
  const p = easeOut(lin(t, t0, t0 + dur));
  return {opacity: p, transform: `translateY(${(1 - p) * dist}px)`, filter: `blur(${(1 - p) * 10}px)`};
};

// ---------- Scene wrapper: blur-in, blur + slide-down exit (Ref A) ----------
export const Scene: React.FC<{t: number; s: number; e: number; children: React.ReactNode; noExit?: boolean}> = ({t, s, e, children, noExit}) => {
  if (t < s - 0.02 || t > e + 0.45) return null;
  const inP = easeOut(lin(t, s, s + 0.28));
  const outP = noExit ? 0 : Easing.in(Easing.cubic)(lin(t, e, e + 0.42));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: inP * (1 - outP),
      filter: `blur(${(1 - inP) * 14 + outP * 18}px)`, transform: `translateY(${outP * 90}px) scale(${1 + (1 - inP) * 0.04})`}}>
      {children}
    </div>
  );
};

// ---------- background: black→crimson gradient, drifting grid, glow ----------
export const Background: React.FC<{t: number}> = ({t}) => {
  const drift = (t * 14) % 90;
  return (
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${C.black} 0%, #120709 38%, #4a0f1c 70%, ${C.redDeep} 100%)`}}>
      <div style={{position: 'absolute', inset: -90, transform: `translateY(${drift}px)`,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.055) 2px, transparent 2px)',
        backgroundSize: '90px 90px'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, rgba(224,64,90,0.16) 0%, transparent 55%)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
    </div>
  );
};

// ---------- text primitives ----------
export const Head: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 170, color = C.white, style}) => (
  <div style={{fontFamily: F.head, fontSize: size, lineHeight: 0.92, color, letterSpacing: 2, textAlign: 'center',
    textShadow: '0 8px 30px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
export const ScriptTxt: React.FC<{children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({children, size = 96, style}) => (
  <div style={{fontFamily: F.script, fontSize: size, color: C.red, textAlign: 'center', transform: 'rotate(-4deg)',
    textShadow: '0 0 24px rgba(224,64,90,0.45)', ...style}}>{children}</div>
);
export const Ne: React.FC<{children: React.ReactNode; size?: number; weight?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 64, weight = 800, color = C.white, style}) => (
  <div style={{fontFamily: F.ne, fontWeight: weight, fontSize: size, lineHeight: 1.25, color, textAlign: 'center', ...style}}>{children}</div>
);

/** absolutely-positioned, horizontally centred block */
export const At: React.FC<{y: number; children: React.ReactNode; style?: React.CSSProperties}> = ({y, children, style}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', ...style}}>{children}</div>
);

// ---------- card (Ref A Have / Don't Have box) ----------
export const Card: React.FC<{title?: string; width?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({title, width = 900, children, style}) => (
  <div style={{width, borderRadius: 26, border: `3px solid ${C.cardBorder}`, background: C.cardFill, padding: '26px 34px 34px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.45), inset 0 0 40px rgba(224,64,90,0.15)', ...style}}>
    {title && (
      <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: 34, color: C.soft, paddingBottom: 14, marginBottom: 22, borderBottom: '2px solid rgba(255,255,255,0.3)'}}>{title}</div>
    )}
    {children}
  </div>
);

/** icon + label tile that pops in at t0 */
export const IconTile: React.FC<{t: number; t0: number; Icon: React.FC<any>; label: string; size?: number; labelSize?: number}> = ({t, t0, Icon, label, size = 120, labelSize = 34}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...popStyle(t, t0)}}>
    <div style={{width: size * 1.45, height: size * 1.45, borderRadius: size * 0.36, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.25)', border: '2px solid rgba(255,255,255,0.22)'}}>
      <Icon size={size} color={C.white} strokeWidth={1.7} />
    </div>
    <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: labelSize, color: C.white, textAlign: 'center', lineHeight: 1.15, whiteSpace: 'pre-line'}}>{label}</div>
  </div>
);

/** user-supplied logo if present in public/logos, otherwise a styled wordmark badge */
export const Logo: React.FC<{name: 'claude' | 'remotion' | 'ffmpeg' | 'nodejs'; label: string; size?: number}> = ({name, label, size = 220}) => {
  const f = LOGOS[name];
  if (f) return <Img src={staticFile(f)} style={{height: size, maxWidth: size * 3.2, objectFit: 'contain', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))'}} />;
  return (
    <div style={{height: size, minWidth: size, padding: `0 ${size * 0.22}px`, borderRadius: size * 0.26, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle at 50% 35%, #F05A72 0%, #B8283F 75%)', boxShadow: '0 0 60px rgba(224,64,90,0.55), 0 14px 40px rgba(0,0,0,0.5)',
      fontFamily: F.head, fontSize: size * 0.42, color: '#fff', letterSpacing: 2}}>{label}</div>
  );
};

/** glowing red disc behind hero elements (Ref A) */
export const GlowDisc: React.FC<{size: number; t: number; t0: number}> = ({size, t, t0}) => {
  const p = easeOut(lin(t, t0, t0 + 0.5));
  return (
    <div style={{width: size, height: size, borderRadius: '50%', transform: `scale(${0.6 + 0.4 * p})`, opacity: p,
      background: 'radial-gradient(circle at 50% 40%, #F25C74 0%, #C8283F 60%, rgba(184,40,63,0) 72%)', boxShadow: '0 0 120px rgba(224,64,90,0.45)'}} />
  );
};

// ---------- user images ----------
/** cut-out PNG (transparent bg). sticker = white outline like the reference stickers; float = gentle bob */
export const Cut: React.FC<{src: string; h: number; t: number; t0: number; sticker?: boolean; rot?: number; float?: boolean; style?: React.CSSProperties}> = ({src, h, t, t0, sticker, rot = 0, float = true, style}) => {
  const bob = float ? Math.sin((t - t0) * 2.2) * 6 : 0;
  const outline = sticker ? 'drop-shadow(0 0 0 #fff) drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff) ' : '';
  return (
    <div style={{...popStyle(t, t0), ...style}}>
      <Img src={staticFile(src)} style={{height: h, display: 'block', transform: `translateY(${bob}px) rotate(${rot}deg)`,
        filter: `${outline}drop-shadow(0 18px 30px rgba(0,0,0,0.55))`}} />
    </div>
  );
};
/** photo in a circle or rounded frame; duo = B&W + red duotone (Ref A treatment) with slow push-in */
export const Photo: React.FC<{src: string; w: number; h?: number; t: number; t0: number; circle?: boolean; duo?: boolean; rot?: number; pos?: string; style?: React.CSSProperties}> = ({src, w, h, t, t0, circle, duo, rot = 0, pos = 'center', style}) => {
  const hh = h ?? w;
  const zoom = 1 + Math.max(0, t - t0) * 0.012;
  return (
    <div style={{...popStyle(t, t0), ...style}}>
      <div style={{width: w, height: hh, borderRadius: circle ? '50%' : 28, overflow: 'hidden', position: 'relative', transform: `rotate(${rot}deg)`,
        border: `6px solid ${duo ? C.red : '#fff'}`, boxShadow: `0 0 50px rgba(224,64,90,0.45), 0 20px 40px rgba(0,0,0,0.5)`}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${zoom})`,
          filter: duo ? 'grayscale(1) contrast(1.2) brightness(1.05)' : 'saturate(1.05)'}} />
        {duo && <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(224,64,90,0.05), rgba(184,40,63,0.55))', mixBlendMode: 'multiply'}} />}
      </div>
    </div>
  );
};
/** full-bleed background photo, darkened and red-graded */
export const BgPhoto: React.FC<{src: string; t: number; t0: number; pos?: string}> = ({src, t, t0, pos = 'center'}) => (
  <div style={{position: 'absolute', inset: 0, opacity: easeOut(lin(t, t0, t0 + 0.6)), overflow: 'hidden'}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${1.08 + (t - t0) * 0.006})`}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,6,7,0.82) 0%, rgba(7,6,7,0.55) 45%, rgba(120,20,40,0.78) 100%)'}} />
  </div>
);
