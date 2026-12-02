import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { Map, CalendarDays, NotebookPen, Mouse } from 'lucide-react';
import { Phone, RouteMap } from './Phone';
import { chapters, pictures } from '../data';
import { useGlidingProgress, useSectionProgress } from '../useSectionProgress';
import { phaseAt, storyStops } from '../storyTimeline';
import './story-motion.css';

const plans = [
  { title: '把想去的地方，串成路线', text: '从大同到云冈区，再去浑源。地图上看清沿途，让出发更从容。', icon: Map },
  { title: '为每一站，留一点时间', text: '安排住宿与停留，把时间花在喜欢的地方，也给偶遇留些空白。', icon: CalendarDays },
  { title: '让照片和心情，都有归处', text: '添上沿途的影像与随记。回头看时，每段故事都能找到来处。', icon: NotebookPen },
];
const notes = [
  { image: pictures.carvings, caption: '石壁上的时光', x: -0.58, y: -0.14, tilt: -9 },
  { image: pictures.temple, caption: '抬头，看见悬空寺', x: 0.53, y: 0.025, tilt: 8 },
  { image: pictures.hiker, caption: '山野间的我们', x: -0.43, y: 0.29, tilt: -5 },
];
const labels = ['回到首页', '查看路线', '展开第一段规划', '展开第二段规划', '展开第三段规划', ...chapters.map(c => c.title)];

function HeroCopy({ onExperience }: { onExperience: () => void }) {
  return <div className="hero-copy">
    <span className="hero-eyebrow">让每一次出发，都有迹可循</span>
    <h1>行走之间，<br/><em>遇见生活。</em></h1>
    <p>沿着地图出发，向地方生活靠近。<br/>用路线、影像与手记，收藏属于你的旅途。</p>
    <div className="hero-actions"><button className="button" onClick={onExperience}>开启我的旅途</button><a className="hero-secondary" href="#datong-route">看看如何记录</a></div>
    <div className="hero-caption">此刻出发 · 山西大同</div>
  </div>;
}

function StaticStory({ onExperience }: { onExperience: () => void }) {
  return <div className="static-story" id="story">
    <section className="static-hero"><img src={pictures.hero} alt="树木环绕的古城与寺庙"/><HeroCopy onExperience={onExperience}/></section>
    <section className="static-plan" id="datong-route">
      <span className="section-label">旅行计划</span><h2 className="section-title">规划你的<br/>下一次探索</h2>
      <div className="static-map"><RouteMap/></div>
      {plans.map(plan => <article key={plan.title}><h3>{plan.title}</h3><p>{plan.text}</p></article>)}
    </section>
    <section className="static-films" id="cultural-track">
      <span className="section-label">旅途追踪</span><h2 className="section-title">重温每一个<br/>值得记住的瞬间</h2>
      <div>{chapters.map(c => <figure key={c.title}><img src={c.image} alt={c.location}/><figcaption><h3>{c.title}</h3><p>{c.text}</p></figcaption></figure>)}</div>
    </section>
  </div>;
}

function PlanCopy({ phase }: { phase: number }) {
  return <div className="story-planning"><div className="story-copy-enter">
    <span className="section-label">旅行计划 · 在路上，自有安排</span>
    <h2 className="section-title">规划你的<br/>下一次探索</h2>
    <p className="section-description">从想去的地方，到沿途的小事，<br/>让每一次出发，都多一点期待。</p>
    <div className="plan-list">{plans.map(({ title, text, icon: Icon }, i) =>
      <div key={title} className="plan-mask" data-shown={phase >= i + 2} aria-hidden={phase < i + 2}>
        <div className="plan-line"><span className="plan-icon"><Icon/></span><div><h3>{title}</h3><p>{text}</p></div></div>
      </div>)}</div>
  </div></div>;
}

function FilmCopy({ chapter, go }: { chapter: number; go: (phase: number) => void }) {
  const current = chapters[chapter];
  return <div className="story-films"><div className="story-copy-enter">
    <span className="section-label">旅途追踪 · 影像与故事</span>
    <h2 className="section-title">走过的路，<br/>总有故事留下。</h2>
    <div className="chapter-copy" key={current.title}><span>{current.location}</span><h3>{current.title}</h3><p>{current.text}</p></div>
    <div className="chapter-tabs" aria-label="选择旅途短片">{['石窟','街巷','悬空寺','山野'].map((label,i) =>
      <button key={label} onClick={() => go(5 + i)} aria-current={chapter === i ? 'step' : undefined}><i/><span>{label}</span></button>)}</div>
    <p className="film-note">继续向下，翻到下一段旅途。</p>
  </div></div>;
}

function DesktopStory({ onExperience, width, height }: { onExperience: () => void; width: number; height: number }) {
  const section = useRef<HTMLElement>(null);
  const raw = useSectionProgress(section);
  const glide = useGlidingProgress(raw);
  const [phase, setPhase] = useState(0);
  const phaseRef = useRef(0);
  const updatePhase = (value: number) => {
    const next = phaseAt(value, phaseRef.current);
    if (next !== phaseRef.current) {
      phaseRef.current = next;
      setPhase(next);
    }
  };
  useMotionValueEvent(raw, 'change', updatePhase);
  useLayoutEffect(() => { updatePhase(raw.get()); }, [raw]);

  const w = Math.min(326, height * 0.375, width * 0.24);
  const h = w * 2.04;
  const side = Math.min(width * 0.23, 306);
  const x = useTransform(glide, [0, .145, .31, .365, 1], [0, -side, -side, -side + 23, -side + 23]);
  const y = useTransform(glide, [0, .145, .472, .557, 1], [height * .12 + h / 2, 28, 28, 20, 20]);
  const rotateX = useTransform(glide, [0, .145], [18, 0]);
  const rotateY = useTransform(glide, [0, .145, .472, .557], [0, 3, 3, -4]);
  const scale = useTransform(glide, [0, .145], [1.055, 1]);
  const scene = phase === 0 ? 'hero' : phase < 5 ? 'plan' : 'night';
  const chapter = Math.max(0, phase - 5);
  const go = (targetPhase: number) => {
    const el = section.current;
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + bounds.top + (bounds.height - innerHeight) * storyStops[targetPhase], behavior: 'smooth' });
  };

  return <section ref={section} id="story" className="scroll-story" data-phase={phase} aria-label="旅行计划与旅途影像互动展示">
    <span id="datong-route" className="story-anchor" style={{ top: 'calc(15% - 15svh + 86px)' }}/>
    <span id="cultural-track" className="story-anchor" style={{ top: 'calc(55% - 55svh + 86px)' }}/>
    <div className="story-stage" data-scene={scene}>
      <div className="hero-background"><img src={pictures.hero} alt="" fetchPriority="high"/><div/></div>
      <div className="hero-content" aria-hidden={phase !== 0} inert={phase !== 0}><HeroCopy onExperience={onExperience}/></div>
      {scene === 'plan' && <PlanCopy phase={phase}/>}
      {scene === 'night' && <FilmCopy chapter={chapter} go={go}/>}
      <div className="story-phone-carrier" style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, '--night-offset': (2 * side - 23) + 'px' } as CSSProperties}><motion.div className="story-phone-position" style={{ x, y, scale, rotateX, rotateY, transformPerspective: 1400 }}>
        <div className="story-phone-enter"><Phone progress={raw} phase={phase} chapter={chapter}/></div>
        {scene === 'plan' && notes.slice(0, phase - 1).map((note, i) =>
          <figure key={note.caption} className={'floating-note floating-note-' + i} style={{
            '--note-x': w * note.x + 'px', '--note-y': h * note.y + 'px', '--note-angle': note.tilt + 'deg',
          } as CSSProperties} aria-hidden="true"><img src={note.image} alt=""/><figcaption>{note.caption}</figcaption></figure>)}
      </motion.div></div>
      <div className={'story-guide ' + (scene !== 'plan' ? 'is-white' : '')}><Mouse size={16}/><span>{scene === 'hero' ? '向下探索' : scene === 'night' ? '滚动，故事继续' : '滚动，展开下一段'}</span></div>
      <nav className={'story-stepper ' + (scene !== 'plan' ? 'is-white' : '')} aria-label="互动故事章节">{labels.map((label, i) =>
        <button key={label} aria-label={label} aria-current={phase === i ? 'step' : undefined} className={phase === i ? 'active' : ''} onClick={() => go(i)}><i/></button>)}</nav>
    </div>
  </section>;
}

export function UnifiedScrollytelling({ onExperience }: { onExperience: () => void }) {
  const [size, setSize] = useState(() => ({ width: innerWidth, height: innerHeight }));
  const reduced = useReducedMotion();
  useEffect(() => {
    const resize = () => setSize({ width: innerWidth, height: innerHeight });
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return size.width < 900 || reduced
    ? <StaticStory onExperience={onExperience}/>
    : <DesktopStory onExperience={onExperience} {...size}/>;
}
