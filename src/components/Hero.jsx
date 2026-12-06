import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { animate, stagger } from "animejs";
import { LuArrowDown, LuArrowUpRight, LuMapPin } from "react-icons/lu";
import { profile, projects } from "../data/profile.js";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";
import HeroBackground from "./HeroBackground.jsx";
import Magnetic from "./motion-primitives/Magnetic.jsx";

// Estrutura no estilo das landing pages da Watermelon UI:
// selo de anúncio → título enorme → frase → dois botões → faixa de "quem confia".
export default function Hero({ onContact }) {
  const titleRef = useRef(null);
  const spotRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const clients = projects.filter((p) => p.kind === "client");

  // [anime.js] entrada do nome letra por letra
  useEffect(() => {
    if (!titleRef.current) return;
    const letters = titleRef.current.querySelectorAll(".hero-letter");
    if (reduced) {
      letters.forEach((l) => (l.style.opacity = 1));
      return;
    }
    const anim = animate(letters, {
      opacity: [0, 1],
      translateY: ["0.55em", "0em"],
      rotate: [-14, 0],
      filter: ["blur(14px)", "blur(0px)"],
      duration: 1100,
      delay: stagger(45, { start: 250 }),
      ease: "outExpo",
    });
    return () => anim.revert?.();
  }, [reduced]);

  // holofote que segue o mouse (CSS vars, sem re-render)
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spotRef.current?.style.setProperty("--x", `${e.clientX - r.left}px`);
    spotRef.current?.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const words = profile.name.split(" ");
  const ease = [0.16, 1, 0.3, 1];

  return (
    <section
      id="topo"
      onMouseMove={onMove}
      className="noise relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-16 text-center"
    >
      <HeroBackground />
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden [background:radial-gradient(420px_circle_at_var(--x,50%)_var(--y,40%),rgb(139_92_246/0.13),transparent_70%)] md:block"
      />

      <div className="relative z-10 flex max-w-5xl flex-col items-center">
        {/* selo de anúncio */}
        <motion.a
          href="#contato"
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease }}
          className="border-spin group mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-sm text-mist"
        >
          <span className="relative flex size-2.5 ml-1.5">
            <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-fog">{profile.status}</span>
          <LuArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>

        {/* [anime.js] cada letra é um span animado */}
        <h1
          ref={titleRef}
          aria-label={profile.name}
          className="font-display text-[clamp(3.1rem,11vw,9rem)] leading-[0.92] font-bold tracking-[-0.045em] [perspective:600px]"
        >
          {words.map((word, wi) => (
            <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
              {[...word].map((ch, ci) => (
                <span
                  key={ci}
                  className="hero-letter inline-block bg-gradient-to-b from-white via-fog to-mist/70 bg-clip-text text-transparent opacity-0"
                >
                  {ch}
                </span>
              ))}
              {wi < words.length - 1 && <span className="inline-block w-[0.22em]" />}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.1 }}
          className="mt-6 font-mono text-xs tracking-wide text-neon-cyan/90 sm:text-sm"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease, delay: 1.25 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.45 }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          {/* [Motion Primitives] botão magnético */}
          <Magnetic intensity={0.25}>
            <a
              href="#projetos"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-semibold text-white shadow-[0_0_40px_-8px_rgb(139_92_246/0.8)] sm:w-auto"
            >
              <span className="bg-neon absolute inset-0" />
              <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.35)_50%,transparent_65%)] bg-[length:200%_100%]" />
              <span className="relative">Ver projetos</span>
              <LuArrowDown className="relative transition-transform group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic intensity={0.25}>
            <button
              onClick={onContact}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 font-semibold text-fog backdrop-blur transition-colors hover:border-white/30 hover:bg-white/[0.07] sm:w-auto"
            >
              Fale comigo
            </button>
          </Magnetic>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-dim"
        >
          <LuMapPin /> {profile.location} · {profile.remote}
        </motion.p>
      </div>

      {/* faixa infinita com os negócios atendidos (padrão "logos de clientes") */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 2 }}
        className="relative z-10 mt-16 w-full max-w-5xl"
      >
        <p className="mb-4 text-xs text-dim">Propostas de site criadas para negócios da região</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="flex w-max animate-marquee gap-12">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} className="font-display text-xl font-semibold whitespace-nowrap text-white/35 sm:text-2xl">
                {c.title}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
