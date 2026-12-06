import { motion } from "motion/react";

// [Motion Primitives] adaptado do componente "Glow Effect".
// Um brilho borrado em degradê que gira por trás do elemento pai (que deve ser relative).
export default function GlowEffect({ className = "", blur = "blur-2xl", duration = 6 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ${blur} ${className}`}
      style={{
        backgroundImage:
          "conic-gradient(from 0deg, #4f7cff, #8b5cf6, #d16bff, #38d9f5, #4f7cff)",
      }}
      animate={{ rotate: [0, 360], scale: [1, 1.06, 1] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    />
  );
}
