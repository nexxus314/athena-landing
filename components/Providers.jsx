"use client";

import ReactLenis from "lenis/react";
import { MotionConfig } from "motion/react";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, lerp: 0.16, wheelMultiplier: 1.25 }} />
      {children}
    </MotionConfig>
  );
}
