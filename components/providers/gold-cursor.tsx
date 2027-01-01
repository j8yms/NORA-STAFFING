"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type CursorMode = "default" | "hover" | "label" | "text";

const CURSOR_QUERIES = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToCursorPreference(onChange: () => void) {
  const query = window.matchMedia(CURSOR_QUERIES);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getCursorPreference() {
  return window.matchMedia(CURSOR_QUERIES).matches;
}

function getServerCursorPreference() {
  return false;
}

/**
 * A restrained gold cursor: a quick dot, a trailing ring, a soft ambient glow
 * and contextual labels. Only enabled for fine pointers when the visitor has
 * not asked for reduced motion.
 */
export function GoldCursor() {
  const shouldReduceMotion = useReducedMotion();
  const enabled = useSyncExternalStore(
    subscribeToCursorPreference,
    getCursorPreference,
    getServerCursorPreference,
  );
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const glowX = useSpring(x, { stiffness: 45, damping: 20, mass: 0.75 });
  const glowY = useSpring(y, { stiffness: 45, damping: 20, mass: 0.75 });
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.42 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.42 });
  const dotX = useSpring(x, { stiffness: 900, damping: 52, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 52, mass: 0.2 });

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-gold-cursor");

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as Element | null;

      const suppressed = target?.closest("[data-cursor-suppress]");
      if (suppressed) {
        setMode("default");
        setLabel("");
        return;
      }

      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursorLabel ?? "");
        return;
      }

      const textField = target?.closest(
        "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, select",
      );
      if (textField) {
        setMode("text");
        setLabel("");
        return;
      }

      const interactive = target?.closest(
        "a, button, [role='button'], [data-magnetic], summary, label[for]",
      );
      if (interactive) {
        setMode("hover");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) setVisible(false);
    };
    const handleMouseOver = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    window.addEventListener("blur", handleUp);

    return () => {
      root.classList.remove("has-gold-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
      window.removeEventListener("blur", handleUp);
    };
  }, [enabled, x, y]);

  if (!enabled || shouldReduceMotion) return null;

  const isLabel = mode === "label";
  const isHover = mode === "hover";
  const isText = mode === "text";
  const ringSize = isLabel ? 88 : isHover ? 58 : 36;
  const ringVisible = visible && !isText;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="gold-cursor-glow"
        style={{ x: glowX, y: glowY }}
        animate={{ opacity: visible && !isText ? 1 : 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="gold-cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: ringVisible ? 1 : 0,
          scale: pressed ? 0.82 : 1,
          borderColor: isLabel
            ? "rgba(216, 176, 92, 0)"
            : isHover
              ? "rgba(244, 217, 148, 0.96)"
              : "rgba(244, 217, 148, 0.78)",
          backgroundColor: isLabel
            ? "rgba(216, 176, 92, 1)"
            : isHover
              ? "rgba(216, 176, 92, 0.12)"
              : "rgba(216, 176, 92, 0.035)",
          boxShadow: isLabel
            ? "0 12px 40px rgba(216, 176, 92, 0.3)"
            : isHover
              ? "0 0 24px rgba(216, 176, 92, 0.26), inset 0 0 12px rgba(216, 176, 92, 0.1)"
              : "0 0 18px rgba(216, 176, 92, 0.16)",
        }}
        transition={{
          width: { type: "spring", stiffness: 320, damping: 28, mass: 0.5 },
          height: { type: "spring", stiffness: 320, damping: 28, mass: 0.5 },
          scale: { type: "spring", stiffness: 420, damping: 24, mass: 0.35 },
          opacity: { duration: 0.2 },
          default: { duration: 0.25 },
        }}
      >
        <AnimatePresence mode="wait">
          {isLabel && label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-none select-none whitespace-nowrap font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-obsidian"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="gold-cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isText && !isLabel ? 1 : 0,
          scale: pressed ? 0.7 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
    </>
  );
}
