import { memo, useEffect, useId, useRef, useState } from 'react';
import { animate, motion, MotionValue, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { BatteryFull, Signal, Wifi, Play, Pause, MapPin, ChevronRight, ChevronUp, Heart, Image as ImageIcon } from 'lucide-react';
import { chapters, pictures, filmImages, filmSizes, previewImage } from '../data';
import { FILM_STARTS } from '../storyTimeline';
import './phone-motion.css';

const CLIP_SECONDS = 12;
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
function chapterPosition(raw: number, chapter: number) {
  const start = FILM_STARTS[chapter];
  const end = FILM_STARTS[chapter + 1] ?? 1;
  return clamp01((raw - start) / (end - start));
}

/** Static image and route share one coordinate space. No blur, SVG filters, or dash animation. */
export const RouteMap = memo(function RouteMap() {
  return (
    <div className="map-art phone-route-map">
      <svg viewBox="0 0 1024 867" role="img" aria-label="大同至云冈区再到浑源县的行程示意路线">
        <image href={pictures.map} width="1024" height="867" />
        <path d="M350 185 Q250 214 165 300 Q330 395 572 589 T836 795" fill="none" stroke="#122b34" strokeWidth="17" />
        <path d="M350 185 Q250 214 165 300 Q330 395 572 589 T836 795" fill="none" stroke="#ff5279" strokeWidth="9" strokeDasharray="18 15" />
        {[
          { x: 350, y: 185, label: '大同', tx: 380, ty: 159 },
          { x: 165, y: 300, label: '云冈区', tx: 190, ty: 354 },
          { x: 836, y: 795, label: '浑源县', tx: 628, ty: 797 },
        ].map(stop => <g key={stop.label}>
          <circle cx={stop.x} cy={stop.y} r="18" fill="#ff2a5f" stroke="white" strokeWidth="8" />
          <text x={stop.tx} y={stop.ty} fill="white" stroke="#233c3a" strokeWidth="9" paintOrder="stroke" fontSize="44" fontWeight="700">{stop.label}</text>
        </g>)}
      </svg>
    </div>
  );
});

const TripScreen = memo(function TripScreen({ expanded }: { expanded: boolean }) {
  const [override, setOverride] = useState<{ phase: boolean; open: boolean } | null>(null);
  const open = override?.phase === expanded ? override.open : expanded;
  const sheetId = useId();
  useEffect(() => setOverride(null), [expanded]);
  return <div className="phone-map-layer phone-current-screen" data-phone-screen="map">
    <div className="phone-map-title"><span>我的旅行计划</span><h3>晋北慢游</h3><p>大同 · 云冈区 · 浑源县</p></div>
    <RouteMap />
    <div className={'trip-sheet phone-trip-sheet' + (open ? ' is-open' : '')}>
      <button type="button" className="phone-sheet-toggle" aria-expanded={open} aria-controls={sheetId} onClick={() => setOverride({ phase: expanded, open: !open })}>
        <span className="phone-sheet-grip" aria-hidden="true" />
        <span>{open ? '三天两晚 · 收起行程' : '查看三天两晚的行程'}</span>
        <ChevronUp size={14} aria-hidden="true" />
      </button>
      <div id={sheetId} className="phone-sheet-content" aria-hidden={!open} inert={!open}>
        <h4>把想去的地方，连成一条路</h4>
        <p>大同出发 · 行程示例</p>
        {[
          { name: '大同古城', time: '第一天 · 漫步街巷', img: pictures.hero },
          { name: '云冈区', time: '第二天 · 石窟寻访', img: pictures.buddha },
          { name: '浑源县', time: '第三天 · 悬空寺', img: pictures.temple },
        ].map(stop => <div className="trip-stop" key={stop.name}>
          <img src={stop.img === pictures.hero ? './assets/hero-desktop.webp' : previewImage(stop.img)} alt="" decoding="async" />
          <div><b>{stop.name}</b><small>{stop.time}</small></div>
          <ChevronRight size={13} aria-hidden="true" />
        </div>)}
      </div>
    </div>
  </div>;
});

const NotesScreen = memo(function NotesScreen() {
  return <div className="phone-notes-layer phone-current-screen phone-screen-enter" data-phone-screen="notes">
    <div className="notes-title"><span>我的旅行手记</span><h3>行走晋北</h3><p>三天两晚，慢慢走，慢慢记。</p></div>
    <img className="notes-cover" src={previewImage(pictures.street)} alt="古城街巷" decoding="async" />
    <div className="notes-meta"><span><MapPin size={11} aria-hidden="true" />大同古城</span><span><Heart size={11} aria-hidden="true" />已收藏</span></div>
    <h4>把日常，装进旅途</h4>
    <p className="notes-copy">檐角的光、路过的小巷，<br />还有那些计划之外的惊喜。</p>
    <div className="notes-images"><img src={previewImage(pictures.carvings)} alt="石窟岩壁造像" decoding="async" /><img src={previewImage(pictures.temple)} alt="悬空寺崖壁" decoding="async" /></div>
    <div className="phone-tabbar" aria-hidden="true"><MapPin /><ImageIcon /><Heart /></div>
  </div>;
});

/** Only this small readout updates when playback crosses a percent boundary. */
const FilmReadout = memo(function FilmReadout({ position, chapter }: { position: MotionValue<number>; chapter: number }) {
  const [percent, setPercent] = useState(() => Math.round(position.get() * 100));
  const lastPercent = useRef(percent);
  useMotionValueEvent(position, 'change', value => {
    const next = Math.round(clamp01(value) * 100);
    if (next !== lastPercent.current) {
      lastPercent.current = next;
      setPercent(next);
    }
  });
  const seconds = Math.min(CLIP_SECONDS, Math.floor(percent * CLIP_SECONDS / 100));
  return <>
    <div className="film-progress phone-film-chapters" role="progressbar" aria-label={'第' + (chapter + 1) + '段照片短片进度'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={'四段中的第' + (chapter + 1) + '段，已播放' + seconds + '秒，共12秒'}>
      {chapters.map((entry, index) => <span key={entry.title} aria-hidden="true"><motion.i style={{ scaleX: index < chapter ? 1 : index === chapter ? position : 0 }} /></span>)}
    </div>
    <div className="film-time"><span>00:{String(seconds).padStart(2, '0')}</span><span>00:12</span></div>
  </>;
});

/** Mounted only for the active film chapter. Leaving it stops its animation immediately. */
const PhotoFilm = memo(function PhotoFilm({ chapter, progress }: { chapter: number; progress: MotionValue<number> }) {
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  const control = useRef<{ stop: () => void } | null>(null);
  const position = useMotionValue(chapterPosition(progress.get(), chapter));
  const zoom = useTransform(position, [0, 1], [1, 1.055]);
  const item = chapters[chapter];

  const takeover = useRef<{ fromY: number; distance: number } | null>(null);
  const anchor = useRef<{ scroll: number; visible: number } | null>(null);

  function stopPlayback() {
    control.current?.stop();
    control.current = null;
    playingRef.current = false;
    setPlaying(false);
  }

  useMotionValueEvent(progress, 'change', raw => {
    const scroll = chapterPosition(raw, chapter);
    if (takeover.current) {
      const input = takeover.current;
      input.distance += Math.abs(window.scrollY - input.fromY);
      input.fromY = window.scrollY;
      if (input.distance < 40) return;
      stopPlayback();
      takeover.current = null;
      anchor.current = { scroll, visible: position.get() };
    }
    // Meet the visible frame at takeover and the real chapter endpoints in either direction.
    const a = anchor.current;
    if (!a) { position.set(scroll); return; }
    const next = scroll >= a.scroll
      ? a.visible + (1 - a.visible) * (scroll - a.scroll) / Math.max(0.0001, 1 - a.scroll)
      : a.visible * scroll / Math.max(0.0001, a.scroll);
    position.set(clamp01(next));
  });

  useEffect(() => {
    const stopWhenHidden = () => { if (document.hidden) stopPlayback(); };
    document.addEventListener('visibilitychange', stopWhenHidden);
    window.addEventListener('pagehide', stopPlayback);
    return () => {
      control.current?.stop();
      document.removeEventListener('visibilitychange', stopWhenHidden);
      window.removeEventListener('pagehide', stopPlayback);
    };
  }, []);

  function togglePlayback() {
    takeover.current = { fromY: window.scrollY, distance: 0 };
    if (playingRef.current) { stopPlayback(); return; }
    if (position.get() >= 0.995) position.set(0);
    playingRef.current = true;
    setPlaying(true);
    control.current = animate(position, 1, {
      duration: Math.max(0.1, (1 - position.get()) * CLIP_SECONDS),
      ease: 'linear',
      onComplete: () => {
        playingRef.current = false;
        control.current = null;
        setPlaying(false);
      },
    });
  }

  return <div className="phone-film-layer phone-current-screen phone-screen-enter" data-phone-screen="film" data-film-chapter={chapter + 1}>
    <div className="film-screen">
      <motion.img {...filmImages(chapter)} sizes={filmSizes(chapter)} alt={item.location} decoding="async" draggable={false} style={{ scale: zoom }} />
      <div className="film-shade" />
      <div className="film-top"><span>我的旅途短片</span><span>{chapter + 1} / {chapters.length}</span></div>
      <button type="button" className="film-play" aria-label={playing ? '暂停照片短片' : '播放照片短片'} aria-pressed={playing} onClick={togglePlayback}>
        {playing ? <Pause fill="currentColor" aria-hidden="true" /> : <Play fill="currentColor" aria-hidden="true" />}
      </button>
      <div className="film-bottom"><span className="film-kind">照片短片</span><h3>{item.title}</h3><p><MapPin size={12} aria-hidden="true" />{item.location}</p><FilmReadout position={position} chapter={chapter} /></div>
    </div>
  </div>;
});

export type PhoneProps = { progress: MotionValue<number>; chapter: number; phase: number };
export const Phone = memo(function Phone({ progress, chapter, phase }: PhoneProps) {
  const screen = phase <= 1 ? 'map' : phase <= 4 ? 'notes' : 'film';
  const safeChapter = Math.max(0, Math.min(chapters.length - 1, chapter));
  return <div className="phone-shell phone-motion-shell" data-testid="story-phone" data-screen={screen}>
    <div className="phone-buttons" />
    <div className="phone-screen">
      {screen === 'map' ? <TripScreen expanded={phase === 1} /> : screen === 'notes' ? <NotesScreen /> : <PhotoFilm key={safeChapter} chapter={safeChapter} progress={progress} />}
      <div className={'phone-status ' + (screen === 'notes' ? 'is-ink' : '')} aria-hidden="true"><span>09:41</span><span><Signal /><Wifi /><BatteryFull /></span></div>
      <div className="phone-island" aria-hidden="true" /><div className="phone-home" aria-hidden="true" />
    </div>
  </div>;
});
