import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {
  BadgeCheck, Bot, Brain, CaseSensitive, ChartColumn, Check, CircleHelp, Clapperboard, Code, Cpu, Download, Film, Hammer,
  Heart, Image as ImageIcon, Layers, Merge, MessageSquare, Music, Palette, PenTool, RefreshCw, Scissors, Send, Shapes,
  Shuffle, Smile, Sparkles, SquarePlay, Terminal, TriangleAlert, Type, UserRound, WandSparkles, Wrench,
} from 'lucide-react';
import {
  At, Background, BgPhoto, C, Card, Cut, Photo, F, FPS, GlowDisc, Head, IconTile, Logo, Ne, Scene, ScriptTxt, WORDS, at, clamp01, easeOut, lin, pop, popStyle, riseStyle,
} from './lib';

export const TOTAL_FRAMES = Math.round(142.0 * FPS);

// ---------- scene windows (s) — exits blur out over 0.42 s after `e` ----------
export const S = {
  hook: [0, 1.5], claude: [1.6, 7.75], wants: [7.95, 13.45], watch: [13.75, 20.45], step1: [20.7, 25.3], need: [25.45, 29.45],
  remotion: [29.65, 40.05], ffmpeg: [40.2, 48.2], node: [48.4, 54.85], skills: [55.0, 64.4], guide: [64.6, 75.45],
  assets: [75.6, 83.55], best: [83.7, 96.45], note: [96.6, 109.6], next: [109.8, 121.85], cta: [122.0, 142.0],
} as const;

// ---------- key moments (shared by visuals and SFX so they stay in sync) ----------
const T = {
  claudeLogo: at('Claude', 1.9), pro: at('Professional', 1.9), graphic: at('Graphic', 4.9), jaste: at('जस्तै'),
  design: at('डिजाइन'), anim: at('एनिमेसन'), text: at('टेक्स्ट'), trans: at('ट्रान्जिसनसहित'),
  yastai: at('यस्तै'), aajako: at('आजको'), antim: at('अन्तिमसम्म'), vidEnd: 20.19,
  step: 20.89, account: at('अकाउन्ट'), hunu: at('हुनुपर्छ'),
  skills1: at('Skills', 25), tools1: at('Tools', 25),
  rem: at('Remotion', 29), mg: at('Motion', 31), ta: at('Text', 33), charts: at('Charts'), shapes: at('Shapes'), vfx: at('Visual'),
  ff: at('FFmpeg'), render: at('Render'), cut: at('Cut'), merge: at('Merge'), mp4: at('MP4'),
  node: at('Node.js'), nodeRem: at('Remotion', 50), code: at('कोडहरू'), run: at('चलाउन'),
  sk1: at('Professional', 56), sk2: at('Graphic', 58), sk3: at('Motion', 60), sk4: at('Typography'), sk5: at('Animation'),
  g0: 64.76, g1: at('कुन', 66.7), g2: at('कुन', 68.6), g3: at('कस्तो'), g4: at('भिडियो', 72), g5: at('निर्देशन', 72),
  a0: 75.74, fonts: at('Fonts'), icons: at('Icons'), images: at('Images'), bgs: at('Backgrounds'), logos: at('Logos'), music: at('Music'),
  best: 83.85, setup: 85.53, typeA: 88.75, typeB: 91.6, made: at('Graphic', 91.9), repeat: at('पटक-पटक'),
  note: 96.79, yaad: at('याद'), warnA: 98.89, warnB: 103.3, ccode: 103.9, nRem: at('Remotion', 104), nTools: at('Tools', 104), sep: at('छुट्टाछुट्टै'),
  nextH: 109.93, p1: at('बनाउने', 113.9), p2: at('Install', 115), p3: at('Professional', 118), prac: at('Practical', 120),
  free: at('Free'), hoina: at('होइन'),
  dont: 122.13, cmtA: at('कमेन्टमा'), typeNP: at('NEXT'), typeNPEnd: 128.55, send: 128.65, back: 129.22,
  r1: at('बनाउने', 131.9), r2: at('Install', 134), r3: at('Professional', 135.8), prac2: at('Practical', 139.9),
};

// ---------- sound-effect cue sheet: [file, time(s), volume] ----------
type Cue = [string, number, number];
const whooshIn = (s: number, f = 'whoosh_air'): Cue => [f, s - 0.12, 0.42];
const CUES: Cue[] = [
  ['boom_reveal', 0.0, 0.55], ['whoosh_air', 0.0, 0.4],
  whooshIn(S.claude[0], 'whoosh_mid'), ['chime_msg', T.claudeLogo, 0.3], ['pop1', T.pro, 0.5], ['pop2', T.graphic, 0.5],
  whooshIn(S.wants[0]), ['pop1', T.design, 0.45], ['pop2', T.anim, 0.45], ['pop3', T.text, 0.45], ['pop1', T.trans, 0.45],
  whooshIn(S.watch[0], 'whoosh_mid'), ['pop2', T.yastai, 0.45], ['ding2', T.aajako, 0.35], ['ding1', T.vidEnd, 0.3],
  whooshIn(S.step1[0]), ['pop1', T.step, 0.5], ['pop3', T.account, 0.45], ['ding1', T.hunu, 0.35],
  whooshIn(S.need[0], 'whoosh_mid'), ['pop2', T.skills1, 0.5], ['pop1', T.tools1, 0.5],
  whooshIn(S.remotion[0]), ['chime_msg', T.rem, 0.3], ['pop1', T.mg, 0.42], ['pop2', T.ta, 0.42], ['pop3', T.charts, 0.42], ['pop1', T.shapes, 0.42], ['pop2', T.vfx, 0.42],
  whooshIn(S.ffmpeg[0], 'whoosh_mid'), ['chime_msg', T.ff, 0.3], ['pop1', T.render, 0.42], ['click_switch', T.cut, 0.55], ['pop2', T.merge, 0.42], ['pop3', T.mp4, 0.42],
  whooshIn(S.node[0]), ['chime_msg', T.node, 0.3], ['pop1', T.nodeRem, 0.42], ['pop2', T.code, 0.42],
  whooshIn(S.skills[0], 'whoosh_mid'), ['click_switch', T.sk1, 0.55], ['click_switch', T.sk2, 0.55], ['click_switch', T.sk3, 0.55], ['click_switch', T.sk4, 0.55], ['click_switch', T.sk5, 0.55], ['ding2', T.sk5 + 0.45, 0.3],
  whooshIn(S.guide[0]), ['pop1', T.g1, 0.42], ['pop2', T.g2, 0.42], ['pop3', T.g3, 0.42], ['pop1', T.g4, 0.42], ['ding2', T.g5, 0.32],
  whooshIn(S.assets[0], 'whoosh_mid'), ['pop1', T.fonts, 0.42], ['pop2', T.icons, 0.42], ['pop3', T.images, 0.42], ['pop1', T.bgs, 0.42], ['pop2', T.logos, 0.42], ['pop3', T.music, 0.42],
  whooshIn(S.best[0]), ['chime_msg', T.best, 0.3], ['ding1', T.made, 0.35], ['whoosh_low', T.repeat - 0.1, 0.38],
  ['glitch_power', S.note[0], 0.35], ['chime_msg', T.note + 0.05, 0.28], ['pop1', T.ccode, 0.42], ['pop2', T.nRem, 0.42], ['pop3', T.nTools, 0.42], ['ding2', T.sep, 0.3],
  whooshIn(S.next[0], 'whoosh_mid'), ['boom_reveal', T.nextH, 0.38], ['pop1', T.p1, 0.45], ['pop2', T.p2, 0.45], ['pop3', T.p3, 0.45], ['pop1', T.prac, 0.55],
  ['pop2', 25.95, 0.42], ['whoosh_low', T.sk1 + 0.2, 0.3], ['pop2', T.made + 0.15, 0.45], ['pop1', T.free, 0.45], ['boom_reveal', T.hoina, 0.3],
  ['whoosh_low', T.p2 - 0.05, 0.35], ['pop3', T.cmtA, 0.45],
  whooshIn(S.cta[0]), ['click_mouse', T.send, 0.6], ['ding2', T.send + 0.12, 0.35], ['pop1', T.r1, 0.42], ['pop2', T.r2, 0.42], ['pop3', T.r3, 0.42], ['pop1', T.prac2, 0.5],
];
// typing loops: [start, end]
const TYPING: [number, number][] = [[T.typeA, T.typeB], [T.typeNP, T.typeNPEnd]];

// ---------- captions: one word at a time (Ref A), English keywords in red ----------
const KEY = /^(Claude|AI|Remotion|FFmpeg|Node\.js|Skills?|Tools|NEXT|PART|MP4|Free|Plan|Practical|Install)$/;
const CAPTION_OFF: [number, number][] = [[S.note[0], S.note[1] + 0.3]];
const Captions: React.FC<{t: number}> = ({t}) => {
  if (CAPTION_OFF.some(([a, b]) => t >= a && t < b)) return null;
  let i = -1;
  for (let k = 0; k < WORDS.length; k++) if (WORDS[k].s <= t) i = k; else break;
  if (i < 0) return null;
  const w = WORDS[i];
  const next = WORDS[i + 1];
  const holdUntil = next && next.s - w.e < 0.45 ? next.s : w.e + 0.18;
  if (t >= holdUntil) return null;
  const raw = w.w.replace(/[,।!?]/g, '');
  const latin = /[A-Za-z]/.test(raw);
  const p = pop(t, w.s, 320);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1555, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: latin ? F.ui : F.ne, fontWeight: 800, fontSize: latin ? 62 : 70, letterSpacing: latin ? 1 : 0,
        textTransform: latin ? 'uppercase' : 'none', color: KEY.test(raw) ? C.red : C.white,
        textShadow: '0 4px 18px rgba(0,0,0,0.85)', transform: `scale(${interpolate(p, [0, 1], [0.75, 1])})`, opacity: clamp01((t - w.s) / 0.05)}}>{raw}</div>
    </div>
  );
};

// ---------- small building blocks ----------
const Row: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 40, style}) => (
  <div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap, ...style}}>{children}</div>
);
const Arrow: React.FC<{t: number; t0: number; h?: number}> = ({t, t0, h = 90}) => {
  const p = easeOut(lin(t, t0, t0 + 0.35));
  return <div style={{width: 6, height: h * p, background: `linear-gradient(${C.red}, rgba(224,64,90,0.2))`, borderRadius: 3, margin: '14px 0'}} />;
};
const ListRow: React.FC<{t: number; t0: number; Icon: React.FC<any>; text: string; check?: boolean}> = ({t, t0, Icon, text, check}) => {
  const tick = pop(t, t0 + 0.05, 260);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '18px 10px', borderBottom: '2px solid rgba(255,255,255,0.12)', ...riseStyle(t, t0, 40, 0.3)}}>
      <div style={{width: 84, height: 84, borderRadius: 22, background: check ? `rgba(224,64,90,${0.25 + 0.6 * tick})` : 'rgba(0,0,0,0.3)',
        border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        {check ? <Check size={56} color="#fff" strokeWidth={3} style={{transform: `scale(${tick})`}} /> : <Icon size={50} color="#fff" strokeWidth={1.8} />}
      </div>
      <div style={{fontFamily: /[A-Za-z]/.test(text[0]) ? F.ui : F.ne, fontWeight: 800, fontSize: 46, color: '#fff', lineHeight: 1.15, textAlign: 'left'}}>{text}</div>
    </div>
  );
};
const Typed: React.FC<{t: number; a: number; b: number; text: string}> = ({t, a, b, text}) => {
  const chars = Array.from(text);
  const n = Math.round(chars.length * lin(t, a, b));
  const caret = t >= a && Math.floor(t * 2.5) % 2 === 0;
  return <span>{chars.slice(0, n).join('')}<span style={{opacity: caret ? 1 : 0, color: C.red}}>|</span></span>;
};

// =====================================================================
export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const sc = (k: keyof typeof S) => ({t, s: S[k][0], e: S[k][1]});

  return (
    <AbsoluteFill style={{backgroundColor: C.black}}>
      <Background t={t} />

      {/* 1 HOOK — के तपाईँलाई थाहा छ? */}
      <Scene {...sc('hook')}>
        <At y={250}><div style={riseStyle(t, 0.05)}><ScriptTxt size={110}>Did you know?</ScriptTxt></div></At>
        <At y={470}>
          <div style={{position: 'relative', width: 620, height: 620, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute'}}><GlowDisc size={620} t={t} t0={0} /></div>
            <Cut src="img/c18.png" h={470} t={t} t0={0.08} />
          </div>
        </At>
        <At y={1180}><div style={riseStyle(t, 0.12)}><Ne size={96}>के तपाईँलाई थाहा छ?</Ne></div></At>
      </Scene>

      {/* 2 CLAUDE AI = Video Editor + Graphic Designer */}
      <Scene {...sc('claude')}>
        <At y={190}><div style={riseStyle(t, 1.67)}><ScriptTxt>Now...</ScriptTxt></div></At>
        <At y={340}><div style={popStyle(t, T.claudeLogo)}><Logo name="claude" label="CLAUDE AI" size={210} /></div></At>
        <At y={640}><div style={riseStyle(t, T.pro - 0.1)}><Ne size={52} weight={700} color={C.soft}>लाई एउटा</Ne></div></At>
        <At y={760}>
          <Row gap={70}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}><Cut src="img/c2.png" h={290} t={t} t0={T.pro} rot={-5} /><div style={{...popStyle(t, T.pro), fontFamily: F.ui, fontWeight: 600, fontSize: 38, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line'}}>{'Professional\nVideo Editor'}</div></div>
            <div style={{fontFamily: F.head, fontSize: 150, color: C.red, marginTop: 70, ...popStyle(t, T.graphic)}}>+</div>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}><Photo src="img/p12.jpg" w={270} circle t={t} t0={T.graphic} pos="50% 40%" /><div style={{...popStyle(t, T.graphic), fontFamily: F.ui, fontWeight: 600, fontSize: 38, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line'}}>{'Graphic\nDesigner'}</div></div>
          </Row>
        </At>
        <At y={1250}><div style={riseStyle(t, T.jaste)}><Ne size={74}>जस्तै काम लगाउन सकिन्छ</Ne></div></At>
      </Scene>

      {/* 3 your own design / animation / text effect / transition */}
      <Scene {...sc('wants')}>
        <At y={180}><div style={riseStyle(t, 8.04)}><ScriptTxt>your way</ScriptTxt></div></At>
        <At y={330}><div style={riseStyle(t, 8.3)}><Ne size={104}>आफूले चाहेको</Ne></div></At>
        <At y={560}>
          <Card width={920} style={riseStyle(t, T.design - 0.4)}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 50, justifyItems: 'center', padding: '10px 0'}}>
              <IconTile t={t} t0={T.design} Icon={PenTool} label="डिजाइन" />
              <IconTile t={t} t0={T.anim} Icon={Sparkles} label="एनिमेसन" />
              <IconTile t={t} t0={T.text} Icon={Type} label="टेक्स्ट इफेक्ट" />
              <IconTile t={t} t0={T.trans} Icon={Shuffle} label="ट्रान्जिसन" />
            </div>
          </Card>
        </At>
        <At y={1185}><Photo src="img/p10.jpg" w={300} circle duo t={t} t0={T.design + 0.25} pos="50% 22%" /></At>
      </Scene>

      {/* 4 watch till the end */}
      <Scene {...sc('watch')}>
        <At y={240}><div style={popStyle(t, T.aajako)}><Head size={190}>TILL THE END</Head></div></At>
        <At y={190}><div style={{opacity: 1 - lin(t, T.aajako - 0.2, T.aajako)}}><div style={riseStyle(t, 13.92)}><Ne size={64} weight={700} color={C.soft}>यदि तपाईँ पनि</Ne></div></div></At>
        <At y={430}>
          <div style={{position: 'relative'}}>
            <Cut src="img/c3.png" h={550} t={t} t0={T.yastai - 0.45} />
            <div style={{position: 'absolute', right: -170, top: -70}}><Cut src="img/c14.png" h={220} t={t} t0={T.aajako} rot={12} /></div>
          </div>
          <div style={{width: 760, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.2)', marginTop: 28, opacity: lin(t, T.aajako - 0.3, T.aajako)}}>
            <div style={{width: `${100 * lin(t, T.aajako, T.vidEnd)}%`, height: '100%', borderRadius: 8, background: C.red, boxShadow: `0 0 20px ${C.red}`}} />
          </div>
        </At>
        <At y={1110}><div style={riseStyle(t, T.yastai)}><Ne size={70}>Claude AI बाट यस्तै भिडियो</Ne></div></At>
        <At y={1240}><div style={popStyle(t, T.antim)}><Ne size={84} color={C.red}>अन्तिमसम्म हेर्नुहोस्</Ne></div></At>
      </Scene>

      {/* 5 STEP 01 — Claude AI account */}
      <Scene {...sc('step1')}>
        <At y={210}><div style={popStyle(t, T.step)}><Head size={210} color={C.red}>STEP 01</Head></div></At>
        <At y={440}><div style={riseStyle(t, T.step + 0.3)}><Ne size={70}>सबैभन्दा पहिले</Ne></div></At>
        <At y={620}>
          <Card width={860} style={riseStyle(t, 23.26 - 0.4)}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, padding: '20px 0', position: 'relative'}}>
              <Photo src="img/p1.jpg" w={220} circle t={t} t0={23.26} pos="45% 35%" />
              <div style={popStyle(t, at('Claude', 23))}><Logo name="claude" label="CLAUDE AI" size={130} /></div>
              <div style={popStyle(t, T.account)}><Ne size={84}>अकाउन्ट</Ne></div>
              <div style={{position: 'absolute', right: 10, top: 0, ...popStyle(t, T.hunu)}}><BadgeCheck size={120} color={C.red} strokeWidth={2} /></div>
            </div>
          </Card>
        </At>
      </Scene>

      {/* 6 Skills + Tools */}
      <Scene {...sc('need')}>
        <At y={250}><div style={riseStyle(t, 25.63)}><Ne size={84}>केही आवश्यक</Ne></div></At>
        <At y={560}>
          <Row gap={50}>
            <div style={popStyle(t, T.skills1)}><Card width={420} title="01"><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}><Brain size={170} color="#fff" strokeWidth={1.4} /><Head size={120}>SKILLS</Head></div></Card></div>
            <div style={popStyle(t, T.tools1)}><Card width={420} title="02"><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}><Wrench size={170} color="#fff" strokeWidth={1.4} /><Head size={120}>TOOLS</Head></div></Card></div>
          </Row>
        </At>
        <At y={1060}><Photo src="img/p11.jpg" w={320} circle duo t={t} t0={25.95} pos="50% 30%" /></At>
      </Scene>

      {/* 7 TOOL 01 — Remotion */}
      <Scene {...sc('remotion')}>
        <At y={150}><div style={riseStyle(t, 29.86)}><ScriptTxt>Tool 01</ScriptTxt></div></At>
        <At y={300}><div style={popStyle(t, T.rem)}><Logo name="remotion" label="REMOTION" size={190} /></div></At>
        <At y={640}>
          <Card width={940} title="Remotion →" style={riseStyle(t, T.mg - 0.4)}>
            <Row gap={30}>
              <IconTile t={t} t0={T.mg} Icon={Film} label={'Motion\nGraphics'} size={100} labelSize={32} />
              <IconTile t={t} t0={T.ta} Icon={Type} label={'Text\nAnimation'} size={100} labelSize={32} />
              <IconTile t={t} t0={T.charts} Icon={ChartColumn} label="Charts" size={100} labelSize={32} />
            </Row>
            <Row gap={60} style={{marginTop: 34}}>
              <IconTile t={t} t0={T.shapes} Icon={Shapes} label="Shapes" size={100} labelSize={32} />
              <IconTile t={t} t0={T.vfx} Icon={WandSparkles} label={'Visual\nEffects'} size={100} labelSize={32} />
            </Row>
          </Card>
        </At>
      </Scene>

      {/* 8 TOOL 02 — FFmpeg */}
      <Scene {...sc('ffmpeg')}>
        <At y={150}><div style={riseStyle(t, 40.37)}><ScriptTxt>Tool 02</ScriptTxt></div></At>
        <At y={300}><div style={popStyle(t, T.ff)}><Logo name="ffmpeg" label="FFMPEG" size={190} /></div></At>
        <At y={640}>
          <Card width={900} title="FFmpeg →" style={riseStyle(t, T.render - 0.4)}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 40, justifyItems: 'center'}}>
              <IconTile t={t} t0={T.render} Icon={Cpu} label="Render" size={110} />
              <IconTile t={t} t0={T.cut} Icon={Scissors} label="Cut" size={110} />
              <IconTile t={t} t0={T.merge} Icon={Merge} label="Merge" size={110} />
              <IconTile t={t} t0={T.mp4} Icon={Download} label="MP4 Export" size={110} />
            </div>
          </Card>
        </At>
      </Scene>

      {/* 9 TOOL 03 — Node.js */}
      <Scene {...sc('node')}>
        <At y={150}><div style={riseStyle(t, 48.57)}><ScriptTxt>Tool 03</ScriptTxt></div></At>
        <At y={300}><div style={popStyle(t, T.node)}><Logo name="nodejs" label="NODE.JS" size={190} /></div></At>
        <At y={590}>
          <div style={popStyle(t, T.node + 0.4)}><Terminal size={150} color="#fff" strokeWidth={1.5} /></div>
          <Arrow t={t} t0={T.nodeRem - 0.2} h={110} />
          <Row gap={70}>
            <IconTile t={t} t0={T.nodeRem} Icon={Film} label="Remotion" size={120} />
            <IconTile t={t} t0={T.code} Icon={Code} label="कोडहरू" size={120} />
          </Row>
          <div style={{marginTop: 40, ...riseStyle(t, T.run)}}><Ne size={72} color={C.red}>चलाउन मद्दत</Ne></div>
        </At>
      </Scene>

      {/* 10 the 5 Skills checklist */}
      <Scene {...sc('skills')}>
        <At y={140}><div style={riseStyle(t, 55.19)}><ScriptTxt>Skills</ScriptTxt></div></At>
        <At y={290}><div style={popStyle(t, 55.4)}><Head size={170}>5 SKILLS</Head></div></At>
        <At y={520}>
          <Card width={920} style={riseStyle(t, T.sk1 - 0.4)}>
            <ListRow t={t} t0={T.sk1} Icon={Check} check text="Professional Video Editing" />
            <ListRow t={t} t0={T.sk2} Icon={Check} check text="Graphic Design" />
            <ListRow t={t} t0={T.sk3} Icon={Check} check text="Motion Graphics" />
            <ListRow t={t} t0={T.sk4} Icon={Check} check text="Typography" />
            <ListRow t={t} t0={T.sk5} Icon={Check} check text="Animation" />
          </Card>
        </At>
        <At y={1215}><Cut src="img/c16.png" h={320} t={t} t0={T.sk1 + 0.3} float={false} /></At>
      </Scene>

      {/* 11 Skills guide Claude: what / where / how */}
      <Scene {...sc('guide')}>
        <At y={150}>
          <Row gap={30} style={{alignItems: 'center'}}>
            <div style={popStyle(t, T.g0)}><Brain size={130} color={C.red} strokeWidth={1.6} /></div>
            <div style={{fontFamily: F.head, fontSize: 110, color: '#fff', ...popStyle(t, T.g0 + 0.3)}}>→</div>
            <div style={popStyle(t, at('Claude', 66))}><Logo name="claude" label="CLAUDE" size={140} /></div>
          </Row>
        </At>
        <At y={380}><div style={riseStyle(t, T.g0)}><Ne size={60} weight={700} color={C.soft}>Skills को मद्दतले</Ne></div></At>
        <At y={520}>
          <Card width={940} style={riseStyle(t, T.g1 - 0.4)}>
            <ListRow t={t} t0={T.g1} Icon={PenTool} text="कुन डिजाइन कसरी बनाउने" />
            <ListRow t={t} t0={T.g2} Icon={Type} text="कुन टेक्स्ट कहाँ राख्ने" />
            <ListRow t={t} t0={T.g3} Icon={Sparkles} text="कस्तो एनिमेसन दिने" />
            <ListRow t={t} t0={T.g4} Icon={Film} text="भिडियो कसरी तयार गर्ने" />
          </Card>
        </At>
        <At y={1110}><Row gap={30} style={{alignItems: 'center'}}><Photo src="img/p19.jpg" w={250} circle duo t={t} t0={T.g5 - 0.3} pos="50% 28%" /><div style={popStyle(t, T.g5)}><Ne size={72}>निर्देशन दिन सकिन्छ</Ne></div></Row></At>
      </Scene>

      {/* 12 your assets — orbit ring (Ref A) */}
      <Scene {...sc('assets')}>
        <At y={170}><div style={riseStyle(t, T.a0)}><Ne size={80}>आफ्नो आवश्यकता अनुसार</Ne></div></At>
        {(() => {
          const items: [React.FC<any>, string, number, string?][] = [[CaseSensitive, 'Fonts', T.fonts], [Smile, 'Icons', T.icons], [ImageIcon, 'Images', T.images, 'img/p13.jpg'],
            [Layers, 'Backgrounds', T.bgs], [BadgeCheck, 'Logos', T.logos], [Music, 'Music', T.music, 'img/c20.png']];
          const cx = 540, cy = 860, R = 330, rot = (t - T.a0) * 8;
          const ring = easeOut(lin(t, T.a0, T.a0 + 0.8));
          return (
            <>
              <div style={{position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', border: '4px dashed rgba(255,255,255,0.35)',
                transform: `rotate(${rot}deg) scale(${ring})`, opacity: ring}} />
              <div style={{position: 'absolute', left: cx - 130, top: cy - 130}}><div style={popStyle(t, T.a0 + 0.2)}><Logo name="claude" label="CLAUDE" size={260} /></div></div>
              {items.map(([Icon, label, t0, img], i) => {
                const a = ((i / items.length) * 360 - 90 + rot) * (Math.PI / 180);
                const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
                return (
                  <div key={label} style={{position: 'absolute', left: x - 110, top: y - 75, width: 220, ...popStyle(t, t0)}}>
                    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                      <div style={{width: 120, height: 120, borderRadius: 34, background: C.redDeep, border: '3px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(224,64,90,0.5)', overflow: 'hidden'}}>
                        {img ? <Img src={staticFile(img)} style={img.endsWith('.png') ? {height: 100} : {width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%'}} /> : <Icon size={70} color="#fff" strokeWidth={1.8} />}
                      </div>
                      <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#fff'}}>{label}</div>
                    </div>
                  </div>
                );
              })}
            </>
          );
        })()}
        <At y={1300}><div style={riseStyle(t, at('प्रयोग', 82))}><Ne size={70} color={C.red}>प्रयोग गर्न सकिन्छ</Ne></div></At>
      </Scene>

      {/* 13 best part: instruct in plain language, revise again and again */}
      <Scene {...sc('best')}>
        <BgPhoto src="img/p7.jpg" t={t} t0={S.best[0]} pos="30% 60%" />
        <At y={130}><div style={riseStyle(t, T.best)}><ScriptTxt>the best part</ScriptTxt></div></At>
        <At y={290}><div style={riseStyle(t, T.best + 0.2)}><Ne size={88}>सबैभन्दा राम्रो कुरा</Ne></div></At>
        <At y={480}>
          <Card width={940} style={riseStyle(t, T.setup - 0.3)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26, ...riseStyle(t, T.setup)}}>
              <Bot size={60} color={C.red} /><div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: '#fff'}}>Claude</div>
              <div style={{marginLeft: 'auto', fontFamily: F.ne, fontWeight: 700, fontSize: 34, color: C.soft}}>✓ सेटअप तयार</div>
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-end', ...riseStyle(t, T.typeA - 0.2)}}>
              <div style={{maxWidth: 700, background: 'rgba(255,255,255,0.95)', color: '#1a0a0e', borderRadius: '30px 30px 6px 30px', padding: '22px 30px',
                fontFamily: F.ne, fontWeight: 700, fontSize: 44, lineHeight: 1.3}}>
                <Typed t={t} a={T.typeA} b={T.typeB} text="एउटा Graphic Design भिडियो बनाइदेऊ" />
              </div>
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-start', marginTop: 26, ...popStyle(t, T.made)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, background: C.redDeep, color: '#fff', borderRadius: '30px 30px 30px 6px', padding: '22px 30px',
                fontFamily: F.ne, fontWeight: 800, fontSize: 44}}><Film size={52} color="#fff" /> भिडियो तयार ✓</div>
            </div>
          </Card>
        </At>
        <div style={{position: 'absolute', left: 720, top: 880}}><Photo src="img/p17.jpg" w={250} t={t} t0={T.made + 0.15} rot={8} pos="60% 40%" /></div>
        <At y={1180}>
          <div style={popStyle(t, T.repeat)}>
            <Row gap={24} style={{alignItems: 'center'}}>
              <RefreshCw size={96} color={C.red} strokeWidth={2.2} style={{transform: `rotate(${Math.max(0, t - T.repeat) * 220}deg)`}} />
              <Ne size={76}>पटक-पटक परिवर्तन</Ne>
            </Row>
          </div>
        </At>
      </Scene>

      {/* 14 NOTE — Free Plan caveat (pattern break, word-by-word build) */}
      <Scene {...sc('note')}>
        <At y={230}><div style={riseStyle(t, T.note)}><ScriptTxt size={130}>note...</ScriptTxt></div></At>
        <At y={420}><div style={popStyle(t, T.yaad)}><Row gap={16} style={{alignItems: 'center'}}><TriangleAlert size={70} color={C.red} /><Ne size={64} color={C.red}>याद गर्नुहोस्</Ne></Row></div></At>
        <At y={590}>
          <div style={{width: 900, textAlign: 'center', fontFamily: F.ne, fontWeight: 800, fontSize: 66, lineHeight: 1.3, color: '#fff'}}>
            <span style={{color: C.red, opacity: t >= T.warnA ? 1 : 0}}>“</span>
            {WORDS.filter((w) => w.s >= T.warnA - 0.01 && w.s < T.warnB).map((w, i) => (
              <span key={i} style={{opacity: t >= w.s ? 1 : 0, color: /Free|Plan|होइन/.test(w.w) ? C.red : '#fff'}}>{w.w} </span>
            ))}
            <span style={{color: C.red, opacity: t >= T.warnB - 0.3 ? 1 : 0}}>”</span>
          </div>
        </At>
        <At y={1090}>
          <Row gap={24}>
            {([['Claude Code', T.ccode], ['Remotion', T.nRem], ['Tools', T.nTools]] as [string, number][]).map(([l, t0]) => (
              <div key={l} style={{padding: '16px 30px', borderRadius: 50, border: `3px solid ${C.red}`, background: 'rgba(0,0,0,0.35)', fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: '#fff', ...popStyle(t, t0)}}>{l}</div>
            ))}
          </Row>
          <div style={{marginTop: 40, ...riseStyle(t, T.sep)}}><Ne size={74}>छुट्टाछुट्टै सेटअप गर्नुपर्ने हुन सक्छ</Ne></div>
        </At>
        <div style={{position: 'absolute', left: 110, top: 1400}}><Photo src="img/p9.jpg" w={270} circle duo t={t} t0={T.hoina} pos="50% 30%" /></div>
        <div style={{position: 'absolute', right: 110, top: 1370}}><Cut src="img/c8.png" h={300} t={t} t0={T.free} rot={8} /></div>
      </Scene>

      {/* 15 NEXT PART teaser */}
      <Scene {...sc('next')}>
        <At y={180}><div style={popStyle(t, T.nextH)}><Head size={230}>NEXT PART</Head></div></At>
        <At y={420}><div style={riseStyle(t, T.nextH + 0.3)}><Ne size={72} color={C.soft}>अर्को भागमा म देखाउनेछु</Ne></div></At>
        <At y={590}>
          <Card width={920} style={riseStyle(t, T.p1 - 0.4)}>
            <ListRow t={t} t0={T.p1} Icon={Hammer} text="Skills कसरी बनाउने" />
            <ListRow t={t} t0={T.p2} Icon={Download} text="कसरी Install गर्ने" />
            <ListRow t={t} t0={T.p3} Icon={Film} text="Professional Graphic Design भिडियो" />
          </Card>
        </At>
        <At y={970}><Cut src="img/c5.png" h={440} t={t} t0={T.p3} float={false} /></At>
        <div style={{position: 'absolute', right: 0, top: 1010, transform: `translateX(${(1 - easeOut(lin(t, T.p2, T.p2 + 0.45))) * 260}px)`}}>
          <Img src={staticFile('img/c6.png')} style={{height: 330, display: 'block', filter: 'drop-shadow(0 12px 26px rgba(0,0,0,0.55))'}} />
        </div>
        <At y={1370}>
          <div style={{transform: `rotate(-6deg) scale(${interpolate(pop(t, T.prac, 260), [0, 1], [2.2, 1])})`, opacity: clamp01((t - T.prac) / 0.06),
            border: `6px solid ${C.red}`, borderRadius: 18, padding: '6px 40px', fontFamily: F.head, fontSize: 130, color: C.red, letterSpacing: 6}}>PRACTICAL</div>
        </At>
      </Scene>

      {/* 16 CTA — comment NEXT PART */}
      <Scene {...sc('cta')} noExit>
        <At y={170}><div style={popStyle(t, T.dont)}><Ne size={96}>नबिर्सनुहोला!</Ne></div></At>
        <At y={360}><div style={riseStyle(t, T.cmtA - 0.6)}><Ne size={66} weight={700} color={C.soft}>कमेन्टमा लेख्नुहोस्</Ne></div></At>
        <At y={520}>
          <div style={{width: 920, borderRadius: 30, background: 'rgba(255,255,255,0.96)', padding: '28px 30px', display: 'flex', alignItems: 'center', gap: 24,
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)', ...popStyle(t, T.cmtA - 0.3)}}>
            <div style={{width: 96, height: 96, borderRadius: '50%', background: C.redDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <UserRound size={60} color="#fff" />
            </div>
            <div style={{flex: 1, fontFamily: F.ui, fontWeight: 800, fontSize: 64, color: '#1a0a0e', letterSpacing: 1}}>
              {t < T.typeNP ? <span style={{color: '#999', fontWeight: 600, fontSize: 44}}>Add a comment...</span> : <Typed t={t} a={T.typeNP} b={T.typeNPEnd} text="NEXT PART" />}
            </div>
            <div style={{width: 96, height: 96, borderRadius: '50%', background: t >= T.send ? C.red : '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${t >= T.send ? 1 + 0.25 * Math.max(0, 1 - (t - T.send) / 0.25) : 1})`}}>
              <Send size={52} color="#fff" />
            </div>
          </div>
          <div style={{marginTop: 30, ...popStyle(t, T.send + 0.12)}}>
            <Row gap={16} style={{alignItems: 'center'}}><Heart size={80} color={C.red} fill={C.red} /><Ne size={60}>तपाईँहरूका लागि</Ne></Row>
          </div>
        </At>
        <div style={{position: 'absolute', right: 50, top: 800, opacity: 1 - lin(t, T.back - 0.2, T.back + 0.2)}}><Cut src="img/c4.png" h={220} t={t} t0={T.cmtA} sticker rot={6} /></div>
        <div style={{position: 'absolute', left: 50, top: 810, opacity: 1 - lin(t, T.back - 0.2, T.back + 0.2)}}><Cut src="img/c15.png" h={210} t={t} t0={T.send} sticker rot={-6} /></div>
        <At y={1000}>
          <div style={riseStyle(t, T.back)}><Head size={140}>PART 2</Head><Ne size={60} weight={700} color={C.soft}>अर्को भाग लिएर आउनेछु</Ne></div>
          <Row gap={40} style={{marginTop: 36}}>
            <IconTile t={t} t0={T.r1} Icon={Hammer} label="Skills" size={90} labelSize={30} />
            <IconTile t={t} t0={T.r2} Icon={Download} label="Install" size={90} labelSize={30} />
            <IconTile t={t} t0={T.r3} Icon={Film} label="Video" size={90} labelSize={30} />
            <IconTile t={t} t0={T.prac2} Icon={Zap2} label="Practical" size={90} labelSize={30} />
          </Row>
        </At>
      </Scene>

      <Captions t={t} />

      {/* ---------- audio ---------- */}
      <Audio src={staticFile('vo.mp3')} volume={1} />
      {CUES.map(([f, s, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * FPS))} durationInFrames={Math.round(8 * FPS)}>
          <Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
      {TYPING.map(([a, b], i) => (
        <Sequence key={'ty' + i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
          <Audio src={staticFile('sfx/typing_loop.wav')} volume={(f) => 0.22 * Math.min(1, f / 3, (Math.round((b - a) * FPS) - f) / 4)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// small inline icon so the CTA row stays in the same stroke style
const Zap2: React.FC<any> = (p) => <Sparkles {...p} />;
