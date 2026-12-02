import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, transform, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { Map, CalendarDays, NotebookPen, Mouse } from 'lucide-react';
import { Phone, RouteMap } from './Phone';
import { chapters, pictures, previewImage, filmImages, prepareImage, filmSizes } from '../data';
import { useSectionProgress } from '../useSectionProgress';
import { phaseAt, storyStops, FILM_STARTS } from '../storyTimeline';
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
const stepIds = ['top', 'datong-route', 'plan-route', 'plan-stay', 'plan-notes', 'cultural-track', 'film-street', 'film-temple', 'film-hiker'];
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

function StaticFilm({ index }: { index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, { rootMargin: '720px 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  const item = chapters[index];
  return <figure ref={ref} id={index ? stepIds[5 + index] : undefined}>
    <img {...(near ? filmImages(index) : {})} sizes={index === 0 ? "(max-width: 600px) max(495px, 86vw), max(455px, 43vw)" : "(max-width: 600px) 86vw, 43vw"} width="400" height="440" alt={item.location} loading="lazy" decoding="async"/>
    <figcaption><h3>{item.title}</h3><p>{item.text}</p></figcaption>
  </figure>;
}

function StaticStory({ onExperience }: { onExperience: () => void }) {
  return <div className="static-story" id="story">
    <section className="static-hero"><img fetchPriority="high" src={pictures.hero} alt="树木环绕的古城与寺庙"/><HeroCopy onExperience={onExperience}/></section>
    <section className="static-plan" id="datong-route">
      <span className="section-label">旅行计划</span><h2 className="section-title">规划你的<br/>下一次探索</h2>
      <div className="static-map"><RouteMap/></div>
      {plans.map((plan, i) => <article id={stepIds[i + 2]} key={plan.title}><h3>{plan.title}</h3><p>{plan.text}</p></article>)}
    </section>
    <section className="static-films" id="cultural-track">
      <span className="section-label">旅途追踪</span><h2 className="section-title">重温每一个<br/>值得记住的瞬间</h2>
      <div>{chapters.map((c, i) => <StaticFilm key={c.title} index={i}/>)}</div>
    </section>
  </div>;
}

function PlanCopy({ phase, opacity }: { phase: number; opacity: MotionValue<number> }) {
  return <motion.div style={{ opacity }} className="story-planning" aria-hidden={phase < 1 || phase > 4} inert={phase < 1 || phase > 4}><div className="story-copy-enter">
    <span className="section-label">旅行计划 · 在路上，自有安排</span>
    <h2 className="section-title">规划你的<br/>下一次探索</h2>
    <p className="section-description">从想去的地方，到沿途的小事，<br/>让每一次出发，都多一点期待。</p>
    <div className="plan-list">{plans.map(({ title, text, icon: Icon }, i) =>
      <div key={title} className="plan-mask" data-shown={phase >= i + 2} aria-hidden={phase < i + 2}>
        <div className="plan-line"><span className="plan-icon"><Icon/></span><div><h3>{title}</h3><p>{text}</p></div></div>
      </div>)}</div>
  </div></motion.div>;
}

function FilmCopy({ chapter, go, opacity }: { opacity: MotionValue<number>; chapter: number; go: (phase: number) => void }) {
  const current = chapters[chapter];
  return <motion.div className="story-films" style={{ opacity }}><div className="story-copy-enter">
    <span className="section-label">旅途追踪 · 影像与故事</span>
    <h2 className="section-title">走过的路，<br/>总有故事留下。</h2>
    <div className="chapter-copy" key={current.title}><span>{current.location}</span><h3>{current.title}</h3><p>{current.text}</p></div>
    <div className="chapter-tabs" aria-label="选择旅途短片">{['石窟','街巷','悬空寺','山野'].map((label,i) =>
      <button key={label} onClick={() => go(5 + i)} aria-current={chapter === i ? 'step' : undefined}><i/><span>{label}</span></button>)}</div>
    <p className="film-note">继续向下，翻到下一段旅途。</p>
  </div></motion.div>;
}

function DesktopStory({ onExperience, width, height }: { onExperience: () => void; width: number; height: number }) {
  const section = useRef<HTMLElement>(null);
  const raw = useSectionProgress(section);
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
  const handset = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const x = transform([0, .145, .31, .365, .479, .545, 1], [0, -side, -side, -side + 23, -side + 23, side, side]);
    const y = transform([0, .145, .472, .557, 1], [height * .12 + h / 2, 28, 28, 20, 20]);
    const pitch = transform([0, .145], [18, 0]);
    const yaw = transform([0, .145, .472, .557], [0, 3, 3, -4]);
    const scale = transform([0, .145], [1.055, 1]);
    const place = (value: number) => {
      if (handset.current) handset.current.style.transform =
        'perspective(1400px) translate3d(' + x(value) + 'px,' + y(value) + 'px,0) scale(' + scale(value) +
        ') rotateX(' + pitch(value) + 'deg) rotateY(' + yaw(value) + 'deg)';
    };
    place(raw.get());
    return raw.on('change', place);
  }, [raw, side, height, h]);
  const heroOpacity = useTransform(raw, [.032, .093], [1, 0]);
  const planningOpacity = useTransform(raw, [.489, .505], [1, 0]);
  const filmOpacity = useTransform(raw, [.52, .535], [0, 1]);
  const scene = phase === 0 ? 'hero' : phase < 5 ? 'plan' : 'night';
  const chapter = Math.max(0, phase - 5);
  const go = (index: number) => {
    const anchor = document.getElementById(stepIds[index]);
    if (!anchor) return;
    if (location.hash === '#' + anchor.id) anchor.scrollIntoView({ behavior: 'instant' });
    else location.hash = anchor.id;
  };
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = Number((entry.target as HTMLElement).dataset.prepare);
        if (index < 0) {
          [pictures.street, pictures.carvings, pictures.temple].forEach(src => prepareImage(previewImage(src)));
        } else {
          const img = filmImages(index);
          prepareImage(img.src, img.srcSet, filmSizes(index));
        }
        observer.unobserve(entry.target);
      }
    });
    section.current?.querySelectorAll('[data-prepare]').forEach(marker => observer.observe(marker));
    return () => observer.disconnect();
  }, []);

  return <section ref={section} id="story" className="scroll-story" data-phase={phase} aria-label="旅行计划与旅途影像互动展示">
    {[.21, ...FILM_STARTS].map((start, i) => <span key={start} data-prepare={i - 1} aria-hidden="true" className="story-anchor" style={{ top: 'calc(' + start * 100 + '% - ' + start * 100 + 'svh + 40svh)' }}/>)}
    {storyStops.slice(1).map((stop, i) => <span key={stepIds[i + 1]} id={stepIds[i + 1]} className="story-anchor" style={{ top: 'calc(' + stop * 100 + '% - ' + stop * 100 + 'svh + 86px)' }}/>)}
    <div className="story-stage" data-scene={scene}>
      <motion.div className="hero-background" style={{ opacity: heroOpacity }}><img src="./assets/hero-desktop.webp" alt="" fetchPriority="high"/><div/></motion.div>
      <div className="hero-content" aria-hidden={phase !== 0} inert={phase !== 0}><HeroCopy onExperience={onExperience}/></div>
      <PlanCopy phase={phase} opacity={planningOpacity}/>
      {scene === 'night' && <FilmCopy chapter={chapter} go={go} opacity={filmOpacity}/>}
      <div className="story-phone-carrier" style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2 } as CSSProperties}><div className="story-phone-position" ref={handset}>
        <div className="story-phone-enter"><Phone progress={raw} phase={phase} chapter={chapter}/></div>
        {scene === 'plan' && notes.slice(0, phase - 1).map((note, i) =>
          <figure key={note.caption} className={'floating-note floating-note-' + i} style={{
            '--note-x': w * note.x + 'px', '--note-y': h * note.y + 'px', '--note-angle': note.tilt + 'deg',
          } as CSSProperties} aria-hidden="true"><img src={previewImage(note.image)} decoding="async" alt=""/><figcaption>{note.caption}</figcaption></figure>)}
      </div></div>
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
