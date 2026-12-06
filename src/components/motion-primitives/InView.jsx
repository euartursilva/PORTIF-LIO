import { motion } from "motion/react";

// [Motion Primitives] adaptado do componente "In View".
// Revela o conteúdo com fade, deslocamento e blur na primeira vez que aparece ao rolar.
export default function InView({ children, className = "", delay = 0, y = 24, as = "div" }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </Tag>
  );
}
