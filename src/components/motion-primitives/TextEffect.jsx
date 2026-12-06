import { motion } from "motion/react";

// [Motion Primitives] adaptado do componente "Text Effect" (preset fade-in-blur).
// Quebra o texto em palavras e revela cada uma com fade + blur quando entra na tela.
export default function TextEffect({ children, as = "p", className = "", delay = 0, step = 0.025 }) {
  const Tag = motion[as] ?? motion.p;
  const words = String(children).split(" ");

  return (
    <Tag className={className} aria-label={children}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 8, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: delay + i * step }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
