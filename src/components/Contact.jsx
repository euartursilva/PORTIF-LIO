import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LuArrowUpRight, LuCheck, LuCopy, LuGithub, LuInstagram, LuLinkedin, LuMail } from "react-icons/lu";
import { profile } from "../data/profile.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import InView from "./motion-primitives/InView.jsx";
import Magnetic from "./motion-primitives/Magnetic.jsx";
import GlowEffect from "./motion-primitives/GlowEffect.jsx";

// Contato: botões e ícones no estilo da Coconut UI,
// com micro-animações da Motion Primitives (Magnetic e Glow Effect).
const channels = [
  { icon: LuMail, label: "E-mail", handle: profile.email, href: `mailto:${profile.email}` },
  { icon: LuLinkedin, label: "LinkedIn", handle: "Artur Silva Araújo", href: profile.links.linkedin },
  { icon: LuGithub, label: "GitHub", handle: "@euartursilva", href: profile.links.github },
  { icon: LuInstagram, label: "Verus no Instagram", handle: "@verus.solutions", href: profile.links.instagram },
];

export default function Contact({ onContact }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contato" className="relative px-5 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          title="Vamos criar algo que faça sentido."
          description="Quer conversar sobre uma vaga, um projeto ou trocar ideias sobre desenvolvimento? Estou aberto a novas conversas."
        />

        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {/* cartão principal com brilho girando por trás */}
          <InView className="relative isolate">
            <div className="relative h-full rounded-[2rem] p-px">
              <GlowEffect className="opacity-40" blur="blur-3xl" duration={10} />
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2/95 p-7 sm:p-10">
                <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
                <div className="relative">
                  <p className="font-display text-3xl leading-tight font-bold tracking-tight text-fog sm:text-4xl">
                    Tem uma vaga ou um projeto em mente?
                  </p>
                  <p className="mt-4 max-w-md text-mist">
                    Me conte em poucas linhas. Respondo pelo e-mail que você informar.
                  </p>
                </div>
                <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
                  <Magnetic intensity={0.3}>
                    <button
                      onClick={onContact}
                      className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-semibold text-white shadow-[0_0_40px_-8px_rgb(139_92_246/0.8)] sm:w-auto"
                    >
                      <span className="bg-neon absolute inset-0" />
                      <span className="absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.35)_50%,transparent_65%)] bg-[length:200%_100%]" />
                      <span className="relative">Fale comigo</span>
                    </button>
                  </Magnetic>
                  <Magnetic intensity={0.3}>
                    <button
                      onClick={copy}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold text-fog transition-colors hover:border-white/35 hover:bg-white/5 sm:w-auto"
                      aria-live="polite"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={copied ? "ok" : "copy"}
                          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                          transition={{ duration: 0.2 }}
                          className="inline-flex items-center gap-2"
                        >
                          {copied ? <LuCheck className="text-emerald-400" /> : <LuCopy />}
                          {copied ? "E-mail copiado" : "Copiar e-mail"}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </InView>

          {/* canais */}
          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ icon: Icon, label, handle, href }, i) => (
              <InView key={label} as="li" delay={0.1 + i * 0.08} y={16}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-2 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-neon-violet/40"
                >
                  {/* brilho que atravessa o card no hover */}
                  <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_30%,rgb(139_92_246/0.15)_50%,transparent_70%)] transition-transform duration-700 group-hover:translate-x-full" />
                  <div className="relative flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-fog transition-all duration-300 group-hover:scale-110 group-hover:border-neon-violet/50 group-hover:text-neon-pink">
                      <Icon size={20} />
                    </span>
                    <LuArrowUpRight className="text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fog" />
                  </div>
                  <div className="relative">
                    <p className="font-display font-semibold text-fog">{label}</p>
                    <p className="mt-0.5 truncate text-sm text-mist">{handle}</p>
                  </div>
                </a>
              </InView>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
