import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefCallback } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useSectionProgress } from '../useSectionProgress';
import { prepareImage } from '../data';
import './album.css';

const PLACES = [
  { place: '石窟的岩壁浮雕', image: '04c7fad501674580f9f550c41b74edd1.jpg' },
  { place: '石窟里的造像', image: '0adb3ed794717f2ecd8f0e73e4ca133b.jpg' },
  { place: '远望石佛', image: '7e7df3e93e9a4d40416f15fe6a98ae50.jpg' },
  { place: '大同古城的街巷', image: '84e084592a54d881434fe6b0d54ecc81.jpg' },
  { place: '山崖间的悬空寺', image: 'd15c1154e6281c8cfd0d8c5f377b2079.jpg' },
  { place: '应县木塔', image: 'de83d06987cf6438c5facd6262292d23.jpg' },
  { place: '仰望悬空寺', image: 'fa21f951c2e4ef5d244fa69c3dacfa71.jpg' },
];
const MEMORIES = [
  { title: '山野里的自由', note: '把脚步交给远方', image: '33c949a8d9d45a62b67c26044f40447f.jpg' },
  { title: '也把自己拍进风景', note: '这一刻，我在这里', image: '1c08f1e95b744f7a92fa102930aafad2.jpg' },
  { title: '同行的人', note: '一起走过的，才叫回忆', image: '36d35630d1bcfdda88402a8be74f7a98.jpg' },
  { title: '向雪山出发', note: '留住冬天，也留住笑容', image: '5e9f31e69989056d7d2f5ef388f6fa9c.jpg' },
];
type Memory = typeof MEMORIES[number];
type OpenMemory = (memory: Memory, trigger: HTMLButtonElement) => void;
type Pin = { x: number; y: number; scale: number };
type Layout = { width: number; height: number; photoWidth: number; photoHeight: number; pins: Pin[] };
const DESKTOP_MOTION = '(min-width: 900px) and (min-height: 570px) and (prefers-reduced-motion: no-preference)';
const LIFTS = [0.055, -0.075, 0.02, -0.085, 0.03, -0.065, 0.045];
const TILTS = [-8, -4, 3, -3, 4, 2, 8];
const REST_TILTS = [-4, 2, -3, 4, -3, 3, -2];
const TRAVEL = [0, 0.16, 0.36, 0.68, 1];
const SETTLE = (t: number) => t * t * (3 - 2 * t);
const ASSET = './assets/';
const previewSource = (original: string) => ASSET + 'album-previews/' + original.replace(/\.jpg$/, '.webp');

function PlaceImage({ index }: { index: number }) {
  const place = PLACES[index];
  return <img src={previewSource(place.image)} alt={place.place} loading="lazy" decoding="async" />;
}

function Landscape({ index, layout, progress }: { index: number; layout: Layout; progress: MotionValue<number> }) {
  const center = (index - 3) * layout.width * 0.135;
  const fanY = layout.height * (0.44 + LIFTS[index]);
  const pin = layout.pins[index];
  const left = (layout.width - layout.photoWidth) / 2;
  const halfHeight = layout.photoHeight / 2;
  const options = { ease: SETTLE };
  const x = useTransform(progress, TRAVEL, [left + center * 0.82, left + center, left + center, pin.x, pin.x], options);
  const y = useTransform(progress, TRAVEL, [fanY - halfHeight + 18, fanY - halfHeight, fanY - halfHeight, pin.y, pin.y], options);
  const rotate = useTransform(progress, TRAVEL, [TILTS[index] * 1.5, TILTS[index], TILTS[index], REST_TILTS[index], REST_TILTS[index]], options);
  const scale = useTransform(progress, TRAVEL, [0.94, 1, 1, pin.scale, pin.scale], options);
  return <motion.figure className="album-landscape" style={{ x, y, scale, rotate, zIndex: 10 - Math.abs(index - 3) }}>
    <div className="album-drift" style={{ animationDelay: `${index * -0.68}s` }}><PlaceImage index={index} /></div>
  </motion.figure>;
}

function Book({ slotRef }: { slotRef?: (index: number) => RefCallback<HTMLSpanElement> }) {
  const strip = (indexes: number[]) => <div className="album-prints">{indexes.map(index =>
    <span key={index} className="album-print-slot" ref={slotRef?.(index)}>{!slotRef && <PlaceImage index={index} />}</span>
  )}</div>;
  return <article className="album-book" id={slotRef ? undefined : 'travel-book'} aria-label="打开的纸质旅行画册">
    <div className="album-book-cover"><div className="album-book-pages">
      <div className="album-page"><span className="album-page-kicker">屿间 · 旅行手记</span>
        <h3>这一程，<br />有山河，也有我们。</h3><p className="album-page-note">从一张照片，到一段故事。<br />让走过的路，成为翻得开的回忆。</p>{strip([0, 1, 2, 3])}
        <span className="album-page-number">— 01 —</span>
      </div>
      <div className="album-page album-page-right"><span className="album-page-kicker">我的旅途收藏</span>
        {strip([4, 5, 6])}<p>风景会远去，而这一刻会留下。</p>
        <span className="album-page-number">— 02 —</span>
      </div>
    </div><span className="album-book-ribbon" aria-hidden="true" /></div>
  </article>;
}

function MemoryCards({ count, onOpen }: { count: number; onOpen: OpenMemory }) {
  return <div className="album-memories" aria-label="旅途中的我们">{MEMORIES.map((memory, index) => {
    const shown = index < count;
    const style = {
      '--spread': `${(index - 1.5) * 20.4}%`,
      '--rise': `${[0, 16, 21, 1][index]}px`,
      '--tilt': `${[-8, -3, 4, 8][index]}deg`,
      '--launch-x': `${(1.5 - index) * 55}%`,
    } as CSSProperties;
    return <div key={memory.image} className="album-memory" data-shown={shown} style={style} aria-hidden={!shown} inert={!shown}>
      <button className="album-memory-button" type="button" tabIndex={shown ? 0 : -1} aria-label={`查看大图：${memory.title}`} onClick={e => onOpen(memory, e.currentTarget)}>
        <img src={previewSource(memory.image)} alt={memory.title} loading="lazy" decoding="async" />
        <span className="album-memory-title">{memory.title}</span><span className="album-memory-note">{memory.note}</span><span className="album-memory-corner" aria-hidden="true">＋</span>
      </button>
    </div>;
  })}</div>;
}

function AlbumHeading({ book }: { book: boolean }) {
  return <header className="album-header">
    <span className="album-eyebrow">旅途，值得好好收藏</span><h2 id="album-heading">散落在路上的，<br className="album-mobile-break" />汇成一本旅行。</h2>
    <p className="album-description" key={String(book)}>{book ? '照片回到纸页，回忆有了形状。点开一张照片，重温那时的自己。' : '七段行迹，各有风景。把沿途的每一次心动，留在屿间。'}</p>
  </header>;
}

// Layout coordinates ignore our transient transforms, including during resize.
function measureSlot(slot: HTMLElement, scene: HTMLElement, photo: HTMLElement): Pin {
  let x = (slot.offsetWidth - photo.offsetWidth) / 2;
  let y = (slot.offsetHeight - photo.offsetHeight) / 2;
  for (let parent: HTMLElement | null = slot; parent && parent !== scene; parent = parent.offsetParent as HTMLElement | null) {
    x += parent.offsetLeft;
    y += parent.offsetTop;
  }
  return { x, y, scale: slot.offsetWidth / photo.offsetWidth };
}

function AnimatedAlbum({ onOpen }: { onOpen: OpenMemory }) {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLSpanElement | null)[]>([]);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [beat, setBeat] = useState(0);
  const [inView, setInView] = useState(false);
  const progress = useSectionProgress(section);
  useLayoutEffect(() => {
    const stage = scene.current!;
    const sample = stage.querySelector<HTMLElement>('.album-photo-measure')!;
    const measure = () => {
      setLayout({ width: stage.clientWidth, height: stage.clientHeight, photoWidth: sample.offsetWidth, photoHeight: sample.offsetHeight, pins: slots.current.map(slot => measureSlot(slot!, stage, sample)) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(sample);
    for (const slot of slots.current) if (slot) observer.observe(slot);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let last = -1;
    const sync = (value: number) => {
      // Book opens before the photographs arrive; portraits emerge after landing.
      const next = [0.33, 0.70, 0.745, 0.79, 0.835].filter(threshold => value >= threshold).length;
      if (next !== last) { last = next; setBeat(next); }
    };
    sync(progress.get());
    return progress.on('change', sync);
  }, [progress]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => setInView(entries[0].isIntersecting));
    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      [...PLACES, ...MEMORIES].forEach(item => prepareImage(previewSource(item.image)));
      prepare.disconnect();
    }, { rootMargin: '650px 0px' });
    prepare.observe(section.current!);
    observer.observe(section.current!);
    return () => { observer.disconnect(); prepare.disconnect(); };
  }, []);
  return <section id="multi-devices" ref={section} className="album-section album-animated" data-book={beat > 0} data-floating={inView && beat === 0} aria-labelledby="album-heading">
    <span id="travel-book" className="album-scroll-anchor" aria-hidden="true" />
    <div className="album-stage"><AlbumHeading book={beat > 0} />
      <div className="album-scene" ref={scene}>
        <div className="album-photo-measure" aria-hidden="true" />
        <Book slotRef={i => element => { slots.current[i] = element; }} />
        <div className="album-landscapes" aria-label="七张沿途风景照片">{layout && PLACES.map((place, i) => <Landscape key={place.image} index={i} layout={layout} progress={progress} />)}</div>
        <MemoryCards count={Math.max(0, beat - 1)} onOpen={onOpen} />
      </div>
      <div className="album-bottom"><span>收藏沿途风景</span><span className="album-progress" aria-hidden="true"><motion.i style={{ scaleX: progress }} /></span><span>重温旅行的我们</span></div>
    </div>
  </section>;
}

function StaticAlbum({ onOpen }: { onOpen: OpenMemory }) {
  return <section id="multi-devices" className="album-section album-static" aria-labelledby="album-heading">
    <div className="album-stage"><AlbumHeading book={false} /><div className="album-scene">
      <div className="album-landscapes" aria-label="七张沿途风景照片">{PLACES.map((place, index) => <figure key={place.image} className="album-landscape"><PlaceImage index={index} /></figure>)}</div>
      <Book /><MemoryCards count={4} onOpen={onOpen} />
    </div></div>
  </section>;
}

export function SevenPhonesAndAlbum() {
  const [animated, setAnimated] = useState(() => window.matchMedia(DESKTOP_MOTION).matches);
  const [selected, setSelected] = useState<Memory | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_MOTION);
    const sync = () => setAnimated(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.current?.open) dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  const openMemory: OpenMemory = (memory, button) => { trigger.current = button; setSelected(memory); };
  function restoreFocus() { setSelected(null); trigger.current?.focus({ preventScroll: true }); }
  return <>
    {animated ? <AnimatedAlbum onOpen={openMemory} /> : <StaticAlbum onOpen={openMemory} />}
    <dialog ref={dialog} className="album-dialog" aria-labelledby="album-dialog-title" onClose={restoreFocus} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="album-dialog-content"><button className="album-dialog-close" type="button" onClick={() => dialog.current?.close()} aria-label="关闭照片" autoFocus>×</button>
        {selected && <><img className="album-dialog-image" src={ASSET + selected.image} alt={selected.title} /><div className="album-dialog-caption"><h3 id="album-dialog-title">{selected.title}</h3><p>{selected.note}</p></div></>}
      </div>
    </dialog>
  </>;
}
