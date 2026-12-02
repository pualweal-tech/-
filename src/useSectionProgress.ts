import { useLayoutEffect, type RefObject } from 'react';
import { useMotionValue } from 'framer-motion';

export function useSectionProgress(ref: RefObject<HTMLElement | null>) {
  const progress = useMotionValue(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    let start = 0;
    let distance = 0;
    const update = () => {
      const value = distance > 0 ? (window.scrollY - start) / distance : 0;
      progress.set(Math.min(1, Math.max(0, value)));
    };
    // Wheel input only reads scrollY. Remeasure bounds when layout changes.
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      start = bounds.top + window.scrollY;
      distance = bounds.height - window.innerHeight;
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.parentElement) observer.observe(element.parentElement);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
    };
  }, [progress, ref]);
  return progress;
}
