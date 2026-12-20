import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { Star } from 'lucide-react';
import { Phone } from './Phone';
import { GetApp, InkTitle } from './Brand';
import { SevenPhonesAndAlbum } from './SevenPhonesAndAlbum';
import { useSectionProgress } from '../useSectionProgress';
import { refImage } from '../photos';

const scenes = [
  ['datong-route', '旅行计划', '规划你的', '下一次探险'],
  ['plan-stay', '旅行回顾', '添加你的', '动态和心情'],
  ['plan-notes', '旅行灵感', '个性化定制私人', '旅行计划'],
  ['cultural-track', '旅途追踪', '自动记录你的', '旅行路线'],
  ['share', '实时更新', '和家人与朋友共享旅程'],
  ['stats', '参观国家', '记录您的旅途数据'],
];
const chapters = [['datong-route', '计划'], ['cultural-track', '足迹'], ['multi-devices', '重温']];
const last = 10;
const anchors = [...scenes.map(s => s[0]), 'multi-devices', 'gather', 'album', 'travel-book'];

type Progress = MotionValue<number>;
type StoryProps = { onExperience: () => void };

function Hero({ progress, onExperience, active }: StoryProps & { progress: Progress; active: boolean }) {
  const y = useTransform(progress, [0, .79], ['0%', '-100%']);
  return <motion.div style={{ y }} className="hero" inert={!active} aria-hidden={!active}>
    <div className="hero-photo">
      <img src={refImage(0)} alt="雪山脚下的高原湖泊和五彩经幡" fetchPriority="high" />
    </div>
    <div className="hero-copy">
      <div className="awards">
        <span><img src={refImage(1)} alt=""/>App Store 年度旅行精选</span>
        <span><Star aria-hidden="true"/>Google Play 编辑推荐奖</span>
      </div>
      <span className="hero-kicker">适合你所有探险的一站式旅行 App</span>
      <h1>适合你所有探险的<br/>一站式旅行 App</h1>
      <p>加入旅行者的行列，使用「屿间」寻找、记录并重温你的旅程。无论是山川徒步、跨国自驾，还是城市闲步，皆可优雅收录。</p>
      <div className="hero-actions">
        <GetApp onClick={onExperience}/>
        <div className="rating">
          <div aria-hidden="true">{[0,1,2,3,4].map(n => <Star key={n} fill="currentColor"/>)}</div>
          <b>4.9 分 (46,000+ 评价)</b>
        </div>
      </div>
    </div>
  </motion.div>;
}

function SceneCopy({ progress, index, selected }: { progress: Progress; index: number; selected: boolean }) {
  const [id, label, title, line] = scenes[index-1];
  const moving = index === 3 || index === 6;
  const starts = index === 1 ? .66 : index === 4 ? 3.63 : index - .50;
  const ends = index + (moving ? .38 : .5);
  const times = [starts, starts + .23, ends - .23, ends];
  const y = useTransform(progress, times, [1, 0, 0, -1]);
  const offset = useTransform(y, n => 'translateY(calc(var(--rise) * ' + n + '))');
  const opacity = useTransform(progress, times, [0, 1, 1, 0]);
  return <motion.div className={'scene-copy ' + (index <= 3 ? 'plan-copy' : 'track-copy')}
    style={{ transform: offset, opacity }} aria-hidden={!selected} data-active={selected} data-copy={id}>
    <InkTitle>{label}</InkTitle>
    <h2>{title}{line && <><br/>{line}</>}</h2>
  </motion.div>;
}

// Native scroll is linear in scene units. Individual segments have their own
// short ease-in/out and a long settled section on either side of each cut.
function between(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}
function ease(p: number, a: number, b: number) {
  const t = between(p, a, b);
  return t * t * (3 - 2 * t);
}
function PhoneCarrier({ progress, phase, reduced }: { progress: Progress; phase: number; reduced: boolean }) {
  const carrier = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = carrier.current!;
    const stage = el.parentElement!;
    let w = 0, h = 0, small = false, ratio = 0, travel = 0, phoneH = 0, coverH = 0, coverY = 0;
    const paint = (p: number) => {
      const entry = ease(p, 0, .96);
      const inspiration = ease(p, 2.44, 2.93);
      const cross = ease(p, 3.19, 3.95);
      const relive = ease(p, 6.26, 6.95);
      const leave = between(p, 7.3, 8.35);
      const x = small ? 0 : travel * (-entry + .28 * inspiration + 1.72 * cross) * (1 - relive);
      const normalY = small ? h * .095 : h * .021;
      const y = coverY * (1 - entry) + normalY * (entry - relive) - h * (.13 * relive + .72 * leave);
      const angleX = (small ? 12 : 17) * (1 - entry);
      const angleY = small || reduced ? 0 : (12 * entry - 7 * inspiration - 17 * cross) * (1 - relive);
      const scale = (coverH / phoneH) * (1 - entry) + (entry - relive) + ratio * relive;
      el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) perspective(' + Math.max(950,h*1.6) + 'px) rotateX(' +
        angleX + 'deg) rotateY(' + angleY + 'deg) scale(' + scale + ')';
    };
    const measure = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      small = getComputedStyle(stage).getPropertyValue('--narrow').trim() === '1';
      const aspect = 340 / 737;
      phoneH = small ? Math.min(h * .545, w * 1.13) : Math.min(h * .70, w * .57);
      const filmH = small ? Math.min(h * .4, w * .70) : Math.min(h * .5, w * .18 / aspect);
      ratio = filmH / phoneH;
      travel = Math.min(w * .181, h * .36);
      coverH = small ? Math.min(w * 1.46, h * .92) : Math.min(h * 1.095, w * .638);
      const rad = (small ? 12 : 17) * Math.PI / 180;
      const half = coverH * .5 * Math.cos(rad) / (1 + coverH * .5 * Math.sin(rad) / Math.max(950,h*1.6));
      // Match the phone's top edge with the space below the acquisition row.
      const actions = stage.querySelector<HTMLElement>('.hero-actions')!;
      const copy = actions.offsetParent as HTMLElement;
      const bottom = copy.offsetTop + actions.offsetTop + actions.offsetHeight;
      // Leave room for the scenery without anchoring the shorter phone copy to the old gap.
      const start = small && w <= 540 && h >= w
        ? Math.max(bottom + Math.min(48, Math.max(32, h * .055)), h * .5)
        : Math.max(bottom + Math.min(38, h * .041), h * (small ? .60 : .634));
      coverY = start + half - h / 2;
      Object.assign(el.style, { width: phoneH * aspect + 'px', height: phoneH + 'px',
        marginTop: -phoneH / 2 + 'px', marginLeft: -phoneH * aspect / 2 + 'px' });
      paint(progress.get());
    };
    const watcher = new ResizeObserver(measure);
    watcher.observe(stage);
    watcher.observe(stage.querySelector('.hero-copy')!);
    measure();
    const unsubscribe = progress.on('change', paint);
    return () => { watcher.disconnect(); unsubscribe(); };
  }, [progress, reduced]);
  return <div className="phone-carrier" ref={carrier} inert={phase === 0 || phase >= 8} aria-hidden={phase >= 8}>
    <Phone phase={phase} progress={progress}/>
  </div>;
}

function ChapterNav({ progress, phase }: { progress: Progress; phase: number }) {
  const current = phase < 4 ? 0 : phase < 7 ? 1 : 2;
  const opacity = useTransform(progress, [.79, .98], [0, 1]);
  const y = useTransform(progress, [.79, .98], [20, 0]);
  const backing = useTransform(progress, [7.66, 7.92, 8.33, 8.58], [0, 1, 1, 0]);
  return <motion.nav className="chapter-nav" data-current={current} aria-label="旅行章节" style={{ opacity, y }} inert={phase === 0}>
    <motion.span className="chapter-backing" style={{ opacity: backing }} aria-hidden="true"/>
    <span className="chapter-stamp" aria-hidden="true"/>
    {chapters.map(([id, name], i) =>
      <a key={id} href={'#' + id} aria-current={i === current ? 'step' : undefined}>{name}</a>)}
  </motion.nav>;
}

export function UnifiedScrollytelling({ onExperience }: StoryProps) {
  const story = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const progress = useSectionProgress(story, last, reduced);
  const [phase, setPhase] = useState(0);
  const prev = useRef(0);
  const sync = (p: number) => {
    const next = Math.round(p);
    if (next !== prev.current) {
      prev.current = next;
      setPhase(next);
    }
  };
  useMotionValueEvent(progress, 'change', sync);
  useLayoutEffect(() => { sync(progress.get()); }, [progress]);
  const rose = useTransform(progress, [3.28, 3.83], [0, 1]);
  const white = useTransform(progress, [6.34, 6.91], [0, 1]);
  return <section ref={story} id="story" className="scroll-story" data-phase={phase}
    style={{ '--steps': last } as CSSProperties} aria-label="计划、足迹与重温">
    {anchors.map((id,i) => <span key={id} className="story-anchor" aria-hidden="true" id={id} style={{top: 'calc(' + (i+1) + ' * var(--step))'}}/>)}
    <div className="story-stage">
      <motion.div className="stage-bg rose" style={{ opacity: rose }}/>
      <motion.div className="stage-bg white" style={{ opacity: white }}/>
      <Hero progress={progress} active={phase === 0} onExperience={onExperience}/>
      {scenes.map(([id], i) => <SceneCopy key={id} index={i+1} selected={phase === i+1} progress={progress}/>)}
      <PhoneCarrier progress={progress} phase={phase} reduced={reduced}/>
      <SevenPhonesAndAlbum phase={phase} progress={progress}/>
      <ChapterNav progress={progress} phase={phase}/>
    </div>
  </section>;
}
