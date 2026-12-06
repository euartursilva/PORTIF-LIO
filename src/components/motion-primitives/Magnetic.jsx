import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// [Motion Primitives] adaptado do componente "Magnetic".
// O elemento é "puxado" na direção do cursor e volta com mola ao sair.
export default function Magnetic({ children, intensity = 0.3, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 16, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onMove = (e) => {
    // só em dispositivos com mouse
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * intensity);
    y.set((e.clientY - (r.top + r.height / 2)) * intensity);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={`w-full sm:w-auto ${className}`}
    >
      {children}
    </motion.div>
  );
}
