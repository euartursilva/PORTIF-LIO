import { useEffect, useState } from "react";

// Lê a preferência do sistema "reduzir movimento".
// O Motion já respeita isso via <MotionConfig reducedMotion="user">;
// este hook serve para as animações do anime.js.
export function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
