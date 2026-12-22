"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl, conciergeWhatsAppMessage } from "@/lib/config";

/**
 * Floating WhatsApp concierge shortcut. It stays out of the way on arrival,
 * fades in once the visitor has begun exploring, and expands to reveal its
 * label on hover or keyboard focus so it never crowds the page at rest.
 */
export function WhatsAppConcierge() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.92 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-4 z-40 sm:bottom-7 sm:right-7"
        >
          <a
            href={buildWhatsAppUrl(conciergeWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with the NORA concierge on WhatsApp (opens in a new tab)"
            className="group relative inline-flex min-h-[56px] items-center rounded-full border border-gold-light/50 bg-gold p-2 text-obsidian shadow-[0_24px_50px_-18px_rgba(4,26,18,0.95),0_0_0_6px_rgba(216,176,92,0.12)] transition-all duration-500 hover:bg-gold-light hover:shadow-[0_28px_55px_-16px_rgba(4,26,18,0.95),0_0_0_8px_rgba(216,176,92,0.18)]"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-obsidian text-gold-light transition-transform duration-500 group-hover:scale-105">
              <MessageCircle aria-hidden="true" size={18} strokeWidth={1.5} />
            </span>
            <span
              aria-hidden="true"
              className="flex max-w-0 flex-col overflow-hidden whitespace-nowrap text-left opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[9rem] group-hover:pl-3 group-hover:pr-3 group-hover:opacity-100 group-focus-visible:max-w-[9rem] group-focus-visible:pl-3 group-focus-visible:pr-3 group-focus-visible:opacity-100"
            >
              <span className="font-sans text-[7.5px] font-semibold uppercase tracking-[0.2em] text-obsidian/75">
                Private concierge
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-obsidian">
                WhatsApp us
              </span>
            </span>
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
