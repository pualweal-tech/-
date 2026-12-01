import { useLayoutEffect, type RefObject } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';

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

// Fill the gaps between wheel ticks without delaying native scrolling.
export function useGlidingProgress(raw: MotionValue<number>) {
  const position = useMotionValue(raw.get());
  useLayoutEffect(() => {
    let frame = 0;
    let lastTime = 0;
    position.set(raw.get());
    const advance = (time: number) => {
      const elapsed = Math.min(64, Math.max(0, time - lastTime));
      lastTime = time;
      const target = raw.get();
      const gap = target - position.get();
      if (Math.abs(gap) < 0.000035) {
        position.set(target);
        frame = 0;
        return;
      }
      position.set(position.get() + gap * (1 - Math.exp(-elapsed / 52)));
      frame = requestAnimationFrame(advance);
    };
    const unsubscribe = raw.on('change', (target) => {
      if (Math.abs(target - position.get()) > 0.18 || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        position.set(target);
      } else if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(advance);
      }
    });
    return () => { unsubscribe(); cancelAnimationFrame(frame); };
  }, [position, raw]);
  return position;
}
