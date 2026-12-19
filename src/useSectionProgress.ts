import { useLayoutEffect, type RefObject } from 'react';
import { useMotionValue } from 'framer-motion';

/** Measure on layout changes only. The sticky stage and its anchors use the same physical distance. */
export function useSectionProgress(ref: RefObject<HTMLElement | null>, steps = 1, reduced = false) {
  const progress = useMotionValue(0);
  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>('.story-stage');
    let origin = 0, travel = 0;
    const update = () => {
      const p = Math.max(0, Math.min(steps, (window.scrollY - origin) / travel * steps));
      // In reduced motion mode skip the intermediate, partially gathered book.
      const next = reduced ? (Math.round(p) === 8 ? 9 : Math.round(p)) : p;
      if (progress.get() !== next) progress.set(next);
    };
    const measure = () => {
      const box = section.getBoundingClientRect();
      origin = box.top + window.scrollY;
      travel = Math.max(1, box.height - (stage?.getBoundingClientRect().height ?? window.innerHeight));
      update();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    const visibility = new IntersectionObserver(([entry]) => {
      section.toggleAttribute('data-away', !entry.isIntersecting);
    });
    visibility.observe(section);
    if (stage) observer.observe(stage);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pageshow', measure);
    measure();
    return () => {
      observer.disconnect();
      visibility.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('pageshow', measure);
    };
  }, [ref, progress, steps, reduced]);
  return progress;
}
