"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the element follows the pointer, from 0 to 0.5. */
  strength?: number;
};

/**
 * Wraps a button or link so it leans gently toward the cursor. The effect is
 * disabled for coarse pointers and visitors who prefer reduced motion.
 */
export function Magnetic({
  children,
  className = "inline-flex",
  strength = 0.2,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 210, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 210, damping: 18, mass: 0.35 });

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "touch" || shouldReduceMotion) return;

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      data-magnetic="true"
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      {children}
    </motion.span>
  );
}
