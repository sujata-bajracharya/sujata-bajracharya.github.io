"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { CommandMenuProvider } from "./CommandMenu";
import { ProjectFormProvider } from "./ProjectForm";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      <ProjectFormProvider>
        <CommandMenuProvider>{children}</CommandMenuProvider>
      </ProjectFormProvider>
    </MotionConfig>
  );
}
