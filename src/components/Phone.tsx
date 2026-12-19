import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, AnimatePresence, motion, useIsPresent, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check, ChevronRight, Heart, House, MapPin, Pause, Play, Sun, Users } from 'lucide-react';
import { InkTitle } from './Brand';
import { refImage, travelPhoto } from '../photos';
import './phone.css';

const stops = [
  { title: '山西大同', short: '大同古城', photo: refImage(4), x: 87.3, y: 157 },
  { title: '云冈区云冈石窟', short: '云冈石窟', photo: refImage(5), x: 27.3, y: 196 },
  { title: '浑源县悬空寺', short: '悬空寺', photo: refImage(6), x: 261.7, y: 348.8 },
];
const scenes = [
  { photo: refImage(9), label: '哈尔滨', detail: '2023.12.03', alt: '雪道上的单板滑雪者' },
  { photo: refImage(13), label: '山间牧场', detail: '山野漫步', alt: '雾中的牧场和群山' },
  { photo: travelPhoto(47), label: '雪山之下', detail: '高原远眺', alt: '风中的经幡与雪山' },
  { photo: refImage(11), label: '旅途中的我们', detail: '同行的人', alt: '山间投掷树叶的旅伴' },
];

// Keep the currently displayed image decoded and prepare only the adjacent states.
const screenAssets = [
  [refImage(2), refImage(3)],
  stops.map(stop => stop.photo),
  [refImage(7), travelPhoto(16)],
  [travelPhoto(33), travelPhoto(23), refImage(12)],
  [refImage(2), refImage(3), refImage(14), ...stops.map(stop => stop.photo)],
  [refImage(8), refImage(10), refImage(11), refImage(3), travelPhoto(21)],
  [travelPhoto(41), ...stops.map(stop => stop.photo)],
  scenes.map(item => item.photo),
];
function useAdjacentImages(phase: number) {
  useEffect(() => {
    const paths = screenAssets.slice(Math.max(0, phase - 1), phase + 2).flat();
    const images = Array.from(new Set(paths), path => {
      const image = new Image();
      image.decoding = 'async';
      image.src = path;
      void image.decode().catch(() => {});
      return image;
    });
    return () => { images.length = 0; };
  }, [phase]);
}

type Scroll = { progress: MotionValue<number> };
const ribbon = 'M87.3 157 L27.3 196 L261.7 348.8';

/** The satellite image and the overlay share the Figma map crop and the same zoom. */
export const RouteMap = memo(function RouteMap({ tracking = false }: { tracking?: boolean }) {
  return <div className="yj-atlas">
    <svg viewBox="0 0 315.475 474" preserveAspectRatio="none" role="img" aria-label="山西大同、云冈石窟、浑源悬空寺旅行路线示意图">
      <image href={refImage(2)} width="1065.6" height="637.1" x="-393.46" y="-115.09" preserveAspectRatio="none" />
      <path className="yj-route" d={ribbon} stroke={tracking ? '#97ffe9' : '#e2494a'} strokeWidth={tracking ? '3.2' : '2.8'}
        strokeDasharray={tracking ? undefined : '5 4'} strokeLinecap={tracking ? 'round' : 'butt'} fill="none" pathLength={tracking ? 1 : undefined} />
      {!tracking && <path d="M41 179l-3 10 11 2M244 332l4 9-11 3" fill="none" stroke="#e2494a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
      {stops.map(({ title, x, y }, i) => <circle key={title} cx={x} cy={y} r={tracking ? 8 : 7.5} fill={tracking ? '#207561' : '#1e293b'} stroke="white" strokeWidth="2.2" className={tracking ? 'yj-dot yj-delay-' + i : undefined}/>)}
    </svg>
    {tracking && stops.map(({ photo, title, x, y }, i) =>
      <img key={title} alt={title} src={photo} className={'yj-location yj-pop yj-delay-' + i}
        style={{left: (x / 315.475 * 100) + '%', top: (y / 474 * 100) + '%'}} />)}
  </div>;
});

function MapTitle() {
  return <div className="yj-owner">
    <span><img alt="" src={refImage(3)} />丘比特</span>
    <strong>山西大同</strong>
  </div>;
}

const dateLabel = (offset: number) => {
  const date = new Date(2027, 0, 29 + offset);
  return (date.getMonth() + 1) + '月' + date.getDate() + '日';
};

function Planner({ progress, nights, setNights, phase }: Scroll & {
  nights: number[]; setNights: (value: number[]) => void; phase: number;
}) {
  // Reveal the sheet before the map's lower edge scrolls into view.
  const zoom = useTransform(progress, [0, .3, .93], [1.07, 1.23, 1]);
  const sheetY = useTransform(progress, [0, .3, .93], ['100%', '55%', '0%']);
  const reduce = useReducedMotion();
  function change(i: number, count: number) {
    setNights(nights.map((n, key) => key === i ? count : n));
  }
  return <div className="yj-plan">
    <motion.div className="yj-map-window" style={{ scale: zoom }}><RouteMap/></motion.div>
    <MapTitle/>
    <motion.div className="yj-sheet" inert={phase === 0} aria-hidden={phase === 0} style={{ y: sheetY }}>
      <div className="yj-start"><span><House fill="currentColor"/></span>行程开始 · 1月29日 周五</div>
      {stops.map((stop, i) => {
        const begin = nights.slice(0, i).reduce((sum,n) => sum+n, 0);
        const count = nights[i];
        return <motion.div className="yj-stop" key={stop.title}
          initial={reduce ? false : { opacity: 0, y: 8, scale: .94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduce ? 0 : .42, delay: reduce ? 0 : i * .09, ease: [.19,.8,.23,1] }}>
          <img src={stop.photo} alt=""/>
          <div className="yj-stop-name">
            <b>{stop.title}<ChevronRight aria-hidden="true"/></b>
            <small>{count ? dateLabel(begin) + ' - ' + dateLabel(begin+count) : '可添加 1 晚'}</small>
          </div>
          {count > 0 ? <div className="yj-counter">
            <button type="button" disabled={count === 1 && i !== 2} aria-label={stop.short + '减少一晚'} onClick={() => change(i, count-1)}>−</button>
            <span aria-live="polite">{count} 晚</span>
            <button type="button" disabled={count >= 9} aria-label={stop.short + '增加一晚'} onClick={() => change(i, count+1)}>＋</button>
          </div> : <button type="button" className="yj-add" onClick={() => change(i, 1)} aria-label="添加悬空寺住宿">添加</button>}
        </motion.div>;
      })}
    </motion.div>
  </div>;
}

function Journal() {
  return <div className="yj-scene yj-notes">
    <img src={refImage(7)} className="yj-bleed" alt="经幡下的旅行者"/>
    <div className="yj-notes-text yj-pop">
      <span><MapPin/>旅途手记</span>
      <strong>风吹过经幡</strong>
      <p>把这一刻的心情，也留在路上。</p>
    </div>
  </div>;
}

function FloatingNotes() {
  return <>
    <div className="yj-print yj-pop yj-delay-1">
      <img src={travelPhoto(16)} alt=""/>
      <InkTitle>石壁上的时光</InkTitle>
    </div>
    <div className="yj-feeling yj-pop yj-delay-2"><Heart fill="currentColor"/>今天很开心</div>
  </>;
}

function Inspiration({ saved, toggle }: { saved: boolean; toggle: () => void }) {
  return <div className="yj-scene yj-discover">
    <img className="yj-bleed" src={travelPhoto(33)} alt="应县木塔的层层飞檐"/>
    <div className="yj-place-title yj-pop">
      <span><MapPin/>山西 · 朔州</span>
      <strong>应县木塔</strong>
    </div>
    <div className="yj-panel yj-pop">
      <button type="button" className="yj-save" aria-pressed={saved} onClick={toggle}>
        {saved ? <Check/> : <Bookmark/>}{saved ? '已加入旅行计划' : '加入旅行计划'}
      </button>
      <b>沿着晋北，慢慢走</b>
      <p>从浑源再走一程，抬头看木塔飞檐，细数层层斗拱。</p>
      <div className="yj-pair">
        <figure className="yj-pop yj-delay-1"><img alt="云冈石窟" src={travelPhoto(23)}/><figcaption>石窟寻访</figcaption></figure>
        <figure className="yj-pop yj-delay-2"><img alt="大同古城" src={refImage(12)}/><figcaption>古城漫步</figcaption></figure>
      </div>
    </div>
  </div>;
}

function Track({ progress }: Scroll) {
  const scale = useTransform(progress, [3.5, 4, 4.5], [1.08, 1, 1.04]);
  return <div className="yj-scene yj-track">
    <motion.div className="yj-map-window" style={{ scale }}><RouteMap tracking/></motion.div>
    <MapTitle/>
    <div className="yj-log">
      <div className="yj-track-line"><span><ArrowUpRight/></span></div>
      <div className="yj-track-info"><span>09:41 · 大同古城</span><span>17:26 · 浑源</span></div>
      <div className="yj-log-photos">
        {[4, 14, 6].map((idx,i) => <figure key={idx} className={'yj-pop yj-delay-'+i}>
          <img src={refImage(idx)} alt=""/><figcaption>{stops[i].short}</figcaption>
        </figure>)}
      </div>
    </div>
  </div>;
}

function Share() {
  return <div className="yj-scene yj-share">
    <img className="yj-bleed" src={refImage(8)} alt="山崖上的悬空寺"/>
    <img className="yj-memory yj-pop yj-delay-1" src={refImage(11)} alt="同行的朋友"/>
    <div className="yj-shared yj-pop">
      <span><MapPin/>浑源 · 悬空寺</span>
      <strong>此刻，在山崖间</strong>
      <div className="yj-companions yj-pop yj-delay-2">
        <span>{[10, 11, 3].map(index => <img key={index} className="yj-pop" alt="" src={refImage(index)}/>)}</span>
        <Users/>家人与朋友可见
      </div>
    </div>
  </div>;
}

function SharedPhoto() {
  return <figure className="yj-shared-photo yj-pop yj-delay-2" aria-hidden="true">
    <img alt="" src={travelPhoto(21)}/>
    <figcaption><InkTitle>和你们一起</InkTitle> <Heart fill="currentColor"/></figcaption>
  </figure>;
}

function Counter({ value }: { value: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !el.current) return;
    const span = el.current;
    span.textContent = '0';
    const task = animate(0, value, { duration: .82, delay: .14, ease: 'easeOut',
      onUpdate: n => { span.textContent = String(Math.round(n)); } });
    return () => task.stop();
  }, [value, reduce]);
  return <span ref={el}>{value}</span>;
}

function Statistics({ nights, saved }: { nights: number[]; saved: boolean }) {
  const total = nights.reduce((sum,n)=>sum+n,0);
  return <div className="yj-scene yj-stats">
    <div className="yj-globe"><img src={travelPhoto(41)} alt="俯瞰地球"/><i/></div>
    <div className="yj-panel yj-pop">
      <b>旅途数据</b>
      <div className="yj-stats-pair">
        <div className="yj-pop yj-delay-1"><strong><Counter value={total+1}/></strong> 天<small>旅行时间</small></div>
        <div className="yj-pop yj-delay-2"><strong><Counter value={stops.length + Number(saved)}/></strong> 站<small>计划目的地</small></div>
      </div>
      <div className="yj-place-count">住宿安排<span>共 {total} 晚</span></div>
      {stops.map((stop, i) => <div className="yj-count-row" key={stop.title}>
        <img src={stop.photo} alt=""/><span>{stop.short}</span>
        <div><i style={{width: (100 * nights[i] / Math.max(...nights))+'%', animationDelay: (i*.12+.3)+'s'}}/></div>
        <small>{nights[i]} 晚</small>
      </div>)}
    </div>
  </div>;
}

const CLIP_SECONDS = 3;
const RUN_TIME = scenes.length * CLIP_SECONDS;

function FilmPhoto({ index, time }: { index: number; time: MotionValue<number> }) {
  const start = index * CLIP_SECONDS;
  const opacity = useTransform(time, [start, start+.4], [0, 1]);
  const scale = useTransform(time, [start, start+CLIP_SECONDS+.4], [1, 1.08]);
  const reduce = useReducedMotion();
  const item = scenes[index];
  return <motion.img className="yj-bleed" src={item.photo} alt={item.alt}
    style={{opacity: index ? opacity : 1, scale: reduce ? 1 : scale}}/>;
}

function PhotoFilm({ progress }: Scroll) {
  const host = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [scene, setScene] = useState(0);
  const time = useMotionValue(0);
  const fill = useTransform(time, [0,RUN_TIME],[0,1]);
  const item = scenes[scene];
  useMotionValueEvent(time, 'change', seconds => {
    const index = Math.min(scenes.length - 1, Math.floor(seconds / CLIP_SECONDS));
    if (scene !== index) setScene(index);
  });
  useMotionValueEvent(progress, 'change', p => {
    if (p > 7.55 && playing) setPlaying(false);
  });
  useEffect(() => {
    if (!playing || !host.current) return;
    if (time.get() >= RUN_TIME) time.set(0);
    const controls = animate(time, RUN_TIME, {
      duration: RUN_TIME - time.get(), ease: 'linear', onComplete: () => setPlaying(false),
    });
    const pause = () => setPlaying(false);
    const onVisibility = () => { if (document.hidden) pause(); };
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); });
    observer.observe(host.current);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', pause);
    return () => {
      controls.stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', pause);
    };
  }, [playing, time]);
  return <div className="yj-scene yj-film" ref={host}>
    {scenes.map((entry, index) => <FilmPhoto key={entry.label} index={index} time={time}/>)}
    <button className="yj-play" type="button" aria-label={playing ? '暂停旅行照片短片' : '播放旅行照片短片'} aria-pressed={playing}
      onClick={() => setPlaying(value => !value)}>
      {playing ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}
    </button>
    <div className="yj-film-info" key={scene}>
      <span>{item.detail}</span>
      <strong>{item.label}</strong>
      {scene === 0 ? <span><Sun/>-23°C</span> : <span><MapPin/>屿间 · 旅行手记</span>}
    </div>
    <div className="yj-progress" role="progressbar" aria-label="旅行短片章节" aria-valuemin={1} aria-valuemax={scenes.length} aria-valuenow={scene+1}>
      <motion.i style={{scaleX:fill}}/>
    </div>
  </div>;
}

// Keep the outgoing image underneath its replacement for the whole crossfade.
function Screen({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  const duration = useReducedMotion() ? 0 : .24;
  return <motion.div className="yj-screen-layer" inert={!present}
      initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration } }}
      exit={{ opacity: 0, transition: { delay: duration, duration: 0 } }}>
    {children}
  </motion.div>;
}

export const Phone = memo(function Phone({ phase, progress }: Scroll & { phase: number }) {
  const [nights, setNights] = useState([1,2,0]);
  const [saved, setSaved] = useState(false);
  const reduce = useReducedMotion();
  useAdjacentImages(phase);
  return <div className="yj-phone" data-testid="story-phone" data-phase={phase}>
    <div className="yj-phone-screen">
      <AnimatePresence initial={false}>
        <Screen key={Math.max(1, Math.min(phase, 7))}>
          {phase < 2 && <Planner progress={progress} phase={phase} nights={nights} setNights={setNights}/>}
          {phase === 2 && <Journal/>}
          {phase === 3 && <Inspiration saved={saved} toggle={()=>setSaved(value=>!value)}/>}
          {phase === 4 && <Track progress={progress}/>}
          {phase === 5 && <Share/>}
          {phase === 6 && <Statistics nights={nights} saved={saved}/>}
          {phase >= 7 && <PhotoFilm progress={progress}/>}
          {(phase < 2 || phase === 4) && <div className="yj-status" aria-hidden="true"><span>23:07</span><i/></div>}
        </Screen>
      </AnimatePresence>
      <div className="yj-island" aria-hidden="true"/>
    </div>
    <AnimatePresence>
      {(phase === 2 || phase === 5) && <motion.div key={phase} className="yj-floats" aria-hidden="true"
          exit={{ opacity: 0, scale: .87, transition: { duration: reduce ? 0 : .18 } }}>
        {phase === 2 ? <FloatingNotes/> : <SharedPhoto/>}
      </motion.div>}
    </AnimatePresence>
  </div>;
});
