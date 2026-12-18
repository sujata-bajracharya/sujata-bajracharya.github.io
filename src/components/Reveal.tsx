"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Images resolve from soft focus as they enter the viewport — once, never repeated. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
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
