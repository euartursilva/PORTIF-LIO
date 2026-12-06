import { motion } from "motion/react";
import { LuBuilding2, LuMapPin } from "react-icons/lu";
import { profile } from "../data/profile.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import TextEffect from "./motion-primitives/TextEffect.jsx";
import InView from "./motion-primitives/InView.jsx";

// Sobre mim: foto + texto revelado palavra a palavra
// ([Motion Primitives] Text Effect e In View).
export default function About() {
  return (
    <section id="sobre" className="relative px-5 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <InView className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <Photo />
        </InView>

        <div>
          <SectionHeading index="01" title="Código com intenção, aprendizado constante." />
          <div className="space-y-5 text-lg leading-relaxed text-mist">
            {profile.about.map((p, i) => (
              <TextEffect key={i} delay={i * 0.35} step={0.012}>
                {p}
              </TextEffect>
            ))}
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {profile.highlights.map((h, i) => (
              <InView key={h.label} as="li" delay={0.2 + i * 0.12} y={16}>
                <div className="h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-neon-violet/40">
                  <p className="font-display text-base font-semibold text-fog">{h.label}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-mist">{h.text}</p>
                </div>
              </InView>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Photo() {
  return (
    <div className="relative aspect-[4/5]">
      {/* moldura com borda giratória em degradê */}
      <div className="border-spin absolute inset-0 rounded-[2rem] p-2">
        <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-ink-3">
          {profile.photo ? (
            <>
              <img
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                className="h-full w-full object-cover saturate-[0.9] transition-transform duration-[1.2s] ease-out hover:scale-[1.04]"
              />
              {/* leve banho de cor neon na base para integrar a foto ao tema */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-neon-violet/10 to-transparent mix-blend-normal" />
            </>
          ) : (
            // Placeholder: troque profile.photo em src/data/profile.js
            <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(79_124_255/0.35),transparent_55%),radial-gradient(circle_at_80%_90%,rgb(209_107_255/0.3),transparent_50%)]">
              <div className="text-center">
                <span className="text-neon font-display text-8xl font-bold tracking-tighter">AS</span>
                <p className="mt-2 font-mono text-xs text-mist">sua foto aqui</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* selos flutuantes */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 top-10 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 text-sm shadow-xl backdrop-blur sm:-left-8"
      >
        <LuBuilding2 className="text-neon-blue" /> Verus Soluções Inteligentes
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-3 bottom-12 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 text-sm shadow-xl backdrop-blur sm:-right-8"
      >
        <LuMapPin className="text-neon-pink" /> {profile.location}
      </motion.div>
    </div>
  );
}
