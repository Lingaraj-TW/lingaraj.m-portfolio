"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Entrance fade for page content.
 * Starts visible (opacity 1) so docs/marketing pages never render blank
 * if JS hydration is slow or fails — animate is a progressive enhancement.
 */
export function PageFadeIn({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="page-fade-in"
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
