import { useReducedMotion } from "framer-motion";

/** Shared easing for every marketing-page transition. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Card hover lift, disabled when the user prefers reduced motion. */
export function useHoverLift(distance = -4) {
  const reduce = useReducedMotion();
  return reduce ? undefined : { y: distance, transition: { duration: 0.2, ease: EASE } };
}
