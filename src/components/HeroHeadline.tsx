"use client";

import { motion } from "framer-motion";

/** The one deliberate entrance on the site: the headline rises word by word out of a mask. */
export function HeroHeadline({ text, id }: { text: string; id: string }) {
  const words = text.split(" ");
  return (
    <h1 id={id} aria-label={text} className="max-w-[17ch] font-serif text-display tracking-[-0.045em] text-balance">
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.08em] align-top">
            <motion.span
              className="inline-block"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.08 + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
