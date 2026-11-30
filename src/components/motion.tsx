import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Framer Motion presets for the marketing pages.
 *
 * Every helper honours prefers-reduced-motion: when the user has asked for less
 * motion the content renders in its final state with no transform at all,
 * rather than a faster version of the same animation.
 */

import { EASE } from "@/lib/motion";

/** Fade-and-rise as the element scrolls into view. Fires once. */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  style,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Wraps a group whose children should animate in one after another. */
export function Stagger({
  children,
  gap = 0.08,
  style,
  className,
}: {
  children: ReactNode;
  gap?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

/** A single child of <Stagger>. */
export function StaggerItem({
  children,
  y = 22,
  style,
  className,
}: {
  children: ReactNode;
  y?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: reduce ? {} : { opacity: 0, y },
        shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
