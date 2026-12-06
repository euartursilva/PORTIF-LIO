import { useEffect, useMemo, useRef } from "react";
import { animate } from "animejs";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";

// [anime.js] Fundo do hero: partículas que flutuam devagar e linhas de luz
// que atravessam a tela. Tudo em SVG, animado com animate() do anime.js.
const rand = (min, max) => min + Math.random() * (max - min);

export default function HeroBackground() {
  const svgRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  // posições fixas por montagem (não mudam a cada render)
  const dots = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        x: rand(0, 100),
        y: rand(0, 100),
        r: rand(0.6, 2.2),
        hue: Math.random() > 0.5 ? "#4f7cff" : Math.random() > 0.5 ? "#8b5cf6" : "#d16bff",
      })),
    [],
  );
  const lines = useMemo(
    () => Array.from({ length: 5 }, (_, i) => ({ id: i, y: 18 + i * 16 + rand(-5, 5), w: rand(18, 34) })),
    [],
  );

  useEffect(() => {
    if (reduced || !svgRef.current) return;
    const anims = [];

    svgRef.current.querySelectorAll(".hb-dot").forEach((el) => {
      anims.push(
        animate(el, {
          translateX: [0, rand(-60, 60)],
          translateY: [0, rand(-80, 40)],
          opacity: [rand(0.15, 0.4), rand(0.6, 1)],
          duration: rand(5000, 11000),
          delay: rand(0, 2000),
          loop: true,
          alternate: true,
          ease: "inOutSine",
        }),
      );
    });

    svgRef.current.querySelectorAll(".hb-line").forEach((el, i) => {
      anims.push(
        animate(el, {
          translateX: ["-40%", "140%"],
          duration: rand(9000, 16000),
          delay: i * 1800,
          loop: true,
          ease: "inOutQuad",
        }),
      );
    });

    return () => anims.forEach((a) => a.revert?.());
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* orbes de luz em degradê */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-neon-violet/25 blur-[120px]" />
      <div className="absolute top-1/3 -left-40 h-[360px] w-[520px] rounded-full bg-neon-blue/20 blur-[110px]" />
      <div className="absolute -right-32 bottom-0 h-[340px] w-[480px] rounded-full bg-neon-pink/15 blur-[110px]" />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />

      <svg ref={svgRef} className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hb-line" x1="0" x2="1">
            <stop offset="0" stopColor="#4f7cff" stopOpacity="0" />
            <stop offset=".5" stopColor="#8b5cf6" stopOpacity=".9" />
            <stop offset="1" stopColor="#d16bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {lines.map((l) => (
          <rect key={l.id} className="hb-line" x="0" y={`${l.y}%`} width={`${l.w}%`} height="1" fill="url(#hb-line)" />
        ))}
        {dots.map((d) => (
          <circle key={d.id} className="hb-dot" cx={`${d.x}%`} cy={`${d.y}%`} r={d.r} fill={d.hue} opacity=".4" />
        ))}
      </svg>
    </div>
  );
}
