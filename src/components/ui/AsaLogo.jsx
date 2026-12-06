import { useEffect, useId, useRef } from "react";
import { animate, stagger } from "animejs";
import { usePrefersReducedMotion } from "../../hooks/useReducedMotion.js";

// Logo ASA (Artur Silva Araújo) do portfólio antigo, agora em degradê neon.
// [anime.js] Com `draw`, os traços se desenham em sequência ao montar.
export default function AsaLogo({ className = "", draw = true }) {
  const id = useId().replace(/:/g, "");
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!draw || reduced || !ref.current) return;
    const paths = ref.current.querySelectorAll("path");
    const anim = animate(paths, {
      strokeDashoffset: [100, 0],
      duration: 1200,
      delay: stagger(180, { start: 300 }),
      ease: "inOutQuart",
    });
    return () => anim.revert?.();
  }, [draw, reduced]);

  return (
    <svg ref={ref} viewBox="0 0 100 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`asa-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f7cff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100">
        <path pathLength="100" d="M7 54 L22 12 L37 54" stroke={`url(#asa-${id})`} strokeWidth="8" />
        <path
          pathLength="100"
          d="M56.5 24 C54.5 18 45 18 45 25 C45 31.5 55.5 32 55.5 39.5 C55.5 47 45.5 47.5 43.5 42"
          stroke="#d16bff"
          strokeWidth="5.5"
        />
        <path pathLength="100" d="M63 54 L78 12 L93 54" stroke={`url(#asa-${id})`} strokeWidth="8" />
      </g>
    </svg>
  );
}
