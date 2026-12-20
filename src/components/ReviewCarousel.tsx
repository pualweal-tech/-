import { Children, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** The cards stay in one DOM list. CSS sets the layout, the browser owns touch and snap. */
export function ReviewCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const step = useRef(0);
  const current = useRef(0);
  const [active, setActive] = useState(0);
  const [carousel, setCarousel] = useState(false);
  const last = Children.count(children) - 1;

  useLayoutEffect(() => {
    const el = track.current!;
    const measure = () => {
      // Equal-width slides and symmetric end padding put both end stops at the scroll limits.
      const width = last > 0 ? (el.scrollWidth - el.clientWidth) / last : 0;
      if (width === step.current) return;
      step.current = width;
      setCarousel(width > 0);
      el.scrollLeft = current.current * width;
    };
    const sync = () => {
      if (!step.current) return;
      const nearest = Math.max(0, Math.min(last, Math.round(el.scrollLeft / step.current)));
      if (nearest === current.current) return;
      current.current = nearest;
      // Keep keyboard navigation working when the focused end arrow disappears.
      const hidden = nearest === 0 ? '.review-prev' : nearest === last ? '.review-next' : null;
      if (hidden && el.parentElement?.querySelector(hidden) === document.activeElement) {
        el.focus({ preventScroll: true });
      }
      setActive(nearest);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener('scroll', sync, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', sync);
    };
  }, [last]);

  function move(delta: number) {
    const target = Math.max(0, Math.min(last, current.current + delta));
    track.current?.scrollTo({
      left: target * step.current,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <div className="review-deck" onKeyDown={event => {
      if (!carousel || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
      <div className="review-grid" ref={track} id="review-cards"
        role={carousel ? 'group' : undefined} aria-label={carousel ? '旅行者评价，可左右滑动或按方向键切换' : undefined}
        tabIndex={carousel ? 0 : undefined}>
        {children}
      </div>
      {carousel && <>
        <button type="button" className="review-arrow review-prev" aria-label="上一条评价"
          aria-controls="review-cards" disabled={active === 0} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={21} strokeWidth={1.8}/>
        </button>
        <button type="button" className="review-arrow review-next" aria-label="下一条评价"
          aria-controls="review-cards" disabled={active === last} onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={21} strokeWidth={1.8}/>
        </button>
        <span className="sr-only" aria-live="polite" aria-atomic="true">第 {active + 1} 条评价，共 {last + 1} 条</span>
      </>}
    </div>
  );
}
