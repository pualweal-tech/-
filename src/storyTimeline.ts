export const FILM_STARTS = [0.515, 0.64, 0.755, 0.87] as const;
const phaseStarts = [0, 0.068, 0.21, 0.32, 0.425, ...FILM_STARTS];
export const storyStops = [0, 0.15, 0.26, 0.37, 0.455, 0.55, 0.665, 0.78, 0.90];

// A few pixels of tolerance keep a resting wheel from flickering between scenes.
export function phaseAt(progress: number, previous: number) {
  let next = previous;
  while (next < phaseStarts.length - 1 && progress >= phaseStarts[next + 1]) next++;
  while (next > 0 && progress < phaseStarts[next] - 0.002) next--;
  return next;
}
