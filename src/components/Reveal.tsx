"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

// True once the first page has hydrated. Anything that mounts after that arrived
// through in-app navigation, where content should already be in place so the
// page transition (not a second reveal) carries the motion.
let hydrated = false;

/** Images resolve from soft focus as they enter the viewport — once, never repeated. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [instant] = useState(() => hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);

  if (instant) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay }}
    >
      {children}
    </motion.div>
  );
}
