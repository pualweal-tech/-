import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

type Tone = 'hero' | 'paper' | 'night';
type ToneRange = { start: number; end: number; tone: Tone };

export function Navbar({ onExperience }: { onExperience: () => void }) {
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const currentTone = useRef<Tone>('hero');
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const [tone, setTone] = useState<Tone>('hero');

  useEffect(() => {
    let ranges: ToneRange[] = [];
    let links: { id: string; start: number }[] = [];
    let previousLink = '';
    let measureFrame = 0;
    let disposed = false;
    const observed = new Set<Element>();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrowViewport = window.matchMedia('(max-width: 899px)');

    // Native scroll reads cached numbers only; state changes at tone boundaries.
    const updateTone = () => {
      const position = window.scrollY;
      const link = links.find(entry => position >= entry.start)?.id ?? '';
      if (link !== previousLink) { previousLink = link; setActive(link); }
      const next = ranges.find(range => position >= range.start && position < range.end)?.tone ?? 'paper';
      if (next !== currentTone.current) {
        currentTone.current = next;
        setTone(next);
      }
    };
    const queueMeasure = () => {
      if (disposed || measureFrame) return;
      measureFrame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(queueMeasure);
    const observe = (elements: Element[]) => {
      const next = new Set(elements);
      for (const element of observed) {
        if (!next.has(element)) {
          observer.unobserve(element);
          observed.delete(element);
        }
      }
      for (const element of next) {
        if (!observed.has(element)) {
          observer.observe(element);
          observed.add(element);
        }
      }
    };

    function measure() {
      measureFrame = 0;
      if (disposed) return;
      const story = document.getElementById('story');
      const main = document.querySelector('main');
      const navHeight = header.current?.getBoundingClientRect().height ?? 84;
      const probe = navHeight / 2;
      const position = window.scrollY;
      const elements: Element[] = [header.current, main, story].filter((element): element is HTMLElement => element !== null);
      ranges = [];
      if (story?.classList.contains('scroll-story') && !reducedMotion.matches && !narrowViewport.matches) {
        const bounds = story.getBoundingClientRect();
        const top = position + bounds.top;
        const distance = Math.max(1, bounds.height - window.innerHeight);
        ranges = [
          { start: top - probe, end: top + distance * 0.068, tone: 'hero' },
          { start: top + distance * 0.515, end: top + bounds.height - probe, tone: 'night' },
        ];
      } else {
        // The fixed header follows actual static sections, including reduced motion.
        const hero = story?.querySelector<HTMLElement>('.static-hero');
        const films = story?.querySelector<HTMLElement>('.static-films');
        for (const [element, regionTone] of [[hero, 'hero'], [films, 'night']] as const) {
          if (!element) continue;
          const bounds = element.getBoundingClientRect();
          const top = position + bounds.top;
          ranges.push({ start: top - probe, end: top + bounds.height - probe, tone: regionTone });
          elements.push(element);
        }
      }
      const start = (id: string) => position + (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) - navHeight - 3;
      links = [
        { id: 'details', start: start('details') },
        { id: 'travel-book', start: start('multi-devices') },
        { id: 'cultural-track', start: story?.classList.contains('scroll-story') ? ranges[1].start : start('cultural-track') },
        { id: 'datong-route', start: story?.classList.contains('scroll-story') ? ranges[0].end : start('datong-route') },
      ];
      observe(elements);
      updateTone();
    }

    // Main's direct-child changes identify desktop/static replacements without
    // observing chapter text or continuously animated descendants.
    const main = document.querySelector('main');
    const replacementObserver = new MutationObserver(queueMeasure);
    if (main) replacementObserver.observe(main, { childList: true });
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', queueMeasure, { passive: true });
    window.addEventListener('load', queueMeasure, { once: true });
    reducedMotion.addEventListener('change', queueMeasure);
    narrowViewport.addEventListener('change', queueMeasure);
    void document.fonts?.ready.then(queueMeasure);
    measure();
    return () => {
      disposed = true;
      cancelAnimationFrame(measureFrame);
      observer.disconnect();
      replacementObserver.disconnect();
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', queueMeasure);
      window.removeEventListener('load', queueMeasure);
      reducedMotion.removeEventListener('change', queueMeasure);
      narrowViewport.removeEventListener('change', queueMeasure);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);

  return <header ref={header} className={'site-header tone-' + tone}>
    <div className="nav-wrap">
      <a className="brand" href="#top" aria-label="屿间，返回首页"><img src="./assets/sail.svg" alt="" /><span>屿间</span></a>
      <nav id="main-navigation" aria-label="主要导航" className={menu ? 'nav-links is-open' : 'nav-links'}>
        {[['datong-route', '旅行计划'], ['cultural-track', '旅途追踪'], ['travel-book', '旅行画册'], ['details', '关于屿间']].map(([id, name]) => <a key={id} aria-current={active === id ? 'location' : undefined} href={'#' + id} onClick={() => setMenu(false)}>{name}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="button button-small" onClick={onExperience}>体验屿间</button>
        <button ref={menuButton} className="menu-toggle" aria-label={menu ? '关闭导航' : '打开导航'} aria-controls="main-navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
