import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { InkTitle } from './Brand';
import './album.css';
import { refImage } from '../photos';

// The portrait gallery and the printed spread are separate sets in the design.
const memories = [
  { ref: 13, title: '云雾下的山谷', crop: '50% 50%', enter: 6.49, gather: 7.48, pin: -.37, drift: 5.3, tilt: -4 },
  { ref: 14, title: '夜色中的石窟', crop: '50% 50%', enter: 6.43, gather: 7.79, pin: -.12, drift: 3.7, tilt: 3 },
  { ref: 12, title: '古城巷口', crop: '50% 50%', enter: 6.35, gather: 7.38, pin: -.24, drift: 4.6, tilt: -5 },
  { ref: 10, title: '城市夜景下的合影', crop: '50% 58%', enter: 6.33, gather: 7.73, pin: .12, drift: 4.1, tilt: 4 },
  { ref: 7, title: '飞舞的经幡', crop: '73% 50%', enter: 6.45, gather: 7.36, pin: .24, drift: 5.7, tilt: -3 },
  { ref: 11, title: '山野里的自由', crop: '50% 50%', enter: 6.27, gather: 7.53, pin: .37, drift: 4.8, tilt: 5 },
];

const prints = [
  { ref: 18, title: '草原上的牧群' },
  { ref: 17, title: '海滩上的阳伞' },
  { ref: 16, title: '海滨天际线' },
];
type Photo = { ref: number; title: string };
type Selection = { photos: Photo[]; initial: number };
const photo = (item: Photo) => refImage(item.ref);
const ramp = (p: number, start: number, end: number) => Math.max(0, Math.min(1, (p - start) / (end - start)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Progress = MotionValue<number>;
type Open = (index: number, trigger: HTMLButtonElement) => void;
type PictureProps = { index: number; progress: Progress; onOpen: Open };

function FloatingPhoto({ index, progress, onOpen }: PictureProps) {
  const item = memories[index];
  const transform = useTransform(progress, p => {
    const enter = ease(ramp(p, item.enter, item.enter + .39));
    const collect = ease(ramp(p, item.gather, 8.44 + (item.gather - 7.36) * .22));
    // Converge horizontally before dropping below the top edge of the book.
    const x = 'calc(var(--start-x) * ' + (1 - collect) + ' + var(--book-w) * ' + item.pin * collect + ')';
    const y = 'calc(var(--start-y) * ' + (1 - collect) + ' + ' + (56 * collect + (1 - enter) * 6) + 'svh)';
    const scale = .56 + .44 * enter - .72 * collect;
    return 'translate3d(' + x + ',' + y + ',0) scale(' + scale + ') rotate(' + (item.tilt * (1 - enter)) + 'deg)';
  });
  const opacity = useTransform(progress, [item.enter, item.enter + .35, 8.4, 8.57], [0, 1, 1, 0]);
  return <motion.div className="memory-float" style={{ transform, opacity }}>
    <div className="memory-drift" style={{ animationDelay: -index * 1.31 + 's', animationDuration: item.drift + 's' }}>
      <button type="button" aria-label={'查看大图，' + item.title} onClick={e => onOpen(index, e.currentTarget)}>
        <img src={photo(item)} alt={item.title} style={{ objectPosition: item.crop }} decoding="async" />
      </button>
    </div>
  </motion.div>;
}

function Print({ index, progress, onOpen }: PictureProps) {
  const start = 8.23 + index * .24;
  const opacity = useTransform(progress, [start, start + .26], [0, 1]);
  const y = useTransform(progress, [start, start + .26], ['5%', '0%']);
  const item = prints[index];
  return <motion.button className={'memory-print memory-print-' + index} type="button"
      aria-label={'翻看照片，' + item.title} onClick={event => onOpen(index, event.currentTarget)} style={{ opacity, y }}>
    <img src={photo(item)} alt={item.title} decoding="async" />
  </motion.button>;
}

function TravelBook({ progress, onOpen, mode }: { progress: Progress; onOpen: Open; mode: string }) {
  const transform = useTransform(progress, p => {
    const arrival = ease(ramp(p, 7.35, 8.6));
    const lift = ease(ramp(p, 9.12, 9.81));
    return 'translate3d(0, calc(' + (88 * (1 - arrival)) + 'svh - var(--book-lift) * ' + lift + '), 0)';
  });
  const copyOpacity = useTransform(progress, [9.37, 9.65], [0, 1]);
  const copyY = useTransform(progress, [9.37, 9.72], [14, 0]);
  const description = useTransform(progress, [9.56, 9.81], [0, 1]);
  const action = useTransform(progress, [9.72, 9.94], [0, 1]);
  return <motion.article className="memory-book" aria-label="打开的旅行书" style={{ transform }}>
    <div className="memory-pages" inert={mode !== 'pages'}>
      <span className="memory-caption-left">
        <svg aria-hidden="true" viewBox="0 0 318 139" preserveAspectRatio="none">
          <path d="M0 5 Q154 43 318 65" fill="none" stroke="#55fbab" strokeWidth="2.4" />
        </svg>
        {prints[0].title}
      </span>
      <span className="memory-caption-right">{prints[1].title}<br/>{prints[2].title}</span>
      {prints.map((item, index) => <Print key={item.ref} {...{ index, progress, onOpen }}/>)}
    </div>
    <motion.div className="memory-intro" style={{ opacity: copyOpacity, y: copyY }} inert={mode !== 'intro'}>
      <InkTitle>回到你手中</InkTitle>
      <h2>将您的旅程变成一本旅行书</h2>
      <motion.p style={{ opacity: description }}>一份珍藏您旅行回忆的精美纪念品。<br />只需按一下按钮即可制作完成。</motion.p>
      <motion.button style={{ opacity: action }} className="memory-acquire" type="button" aria-label="获得一本，预览旅行书照片" aria-haspopup="dialog"
        onClick={event => onOpen(0, event.currentTarget)}>获得一本 <ArrowRight size={22} strokeWidth={1.6} /></motion.button>
    </motion.div>
  </motion.article>;
}

// Only currently visible controls participate in keyboard navigation.
function activeArea(p: number) {
  if (p >= 6.72 && p < 7.48) return 'photos';
  if (p >= 8.88 && p < 9.32) return 'pages';
  if (p >= 9.78) return 'intro';
  return 'transition';
}

function PhotoViewer({ photos, initial, onClose }: Selection & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initial);
  const step = (delta: number) => setIndex(i => (i + delta + photos.length) % photos.length);
  useEffect(() => {
    const node = dialog.current!;
    if (!node.open) node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, []);
  return createPortal(<dialog ref={dialog} className="memory-viewer" aria-label="旅行书照片预览" onClose={onClose}
    onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    }}>
    <div className="memory-viewer-content">
      <button type="button" className="memory-close" aria-label="关闭照片" onClick={() => dialog.current?.close()} autoFocus><X /></button>
      <img alt={photos[index].title} src={photo(photos[index])} />
      <div className="memory-viewer-nav">
        <button type="button" aria-label="上一张" onClick={() => step(-1)}><ChevronLeft /></button>
        <div aria-live="polite">{photos[index].title}<small>{index + 1} / {photos.length}</small></div>
        <button type="button" aria-label="下一张" onClick={() => step(1)}><ChevronRight /></button>
      </div>
    </div>
  </dialog>, document.body);
}

function AlbumScene({ progress }: { progress: Progress }) {
  const [mode, setMode] = useState(() => activeArea(progress.get()));
  const active = useRef(mode);
  useMotionValueEvent(progress, 'change', p => {
    const next = activeArea(p);
    if (next !== active.current) {
      active.current = next;
      setMode(next);
    }
  });
  const [selected, setSelected] = useState<Selection | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const open = (photos: Photo[]): Open => (initial, button) => {
    trigger.current = button;
    setSelected({ photos, initial });
  };
  const stage = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = stage.current!;
    let visible = true;
    const update = () => root.toggleAttribute('data-paused', !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  const opacity = useTransform(progress, [6.71, 6.98, 7.3, 7.49], [0, 1, 1, 0]);
  const y = useTransform(progress, [6.71, 6.98, 7.3, 7.49], ['5svh', '0svh', '0svh', '-4svh']);
  return <section ref={stage} className="memory-stage" aria-label="重温旅途" data-mode={mode}>
    <div className="memory-photos" inert={mode !== 'photos'}>
      {memories.map((item, index) => <FloatingPhoto key={item.ref} index={index} progress={progress} onOpen={open(memories)} />)}
    </div>
    <motion.div className="memory-caption" style={{ opacity, y }} aria-hidden={mode !== 'photos'}>
      <InkTitle>实时更新</InkTitle>
      <h2>和家人与朋友共享旅程</h2>
    </motion.div>
    <TravelBook progress={progress} mode={mode} onOpen={open(prints)} />
    {selected !== null && <PhotoViewer {...selected} onClose={() => {
      setSelected(null);
      trigger.current?.focus({ preventScroll: true });
    }} />}
  </section>;
}

export function SevenPhonesAndAlbum({ progress, phase }: { progress: Progress; phase: number }) {
  // Start decoding in the preceding chapter; never compete with the hero for bandwidth.
  return phase >= 5 ? <AlbumScene progress={progress} /> : null;
}
