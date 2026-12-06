import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { animate, stagger } from "animejs";
import { LuArrowUpRight } from "react-icons/lu";
import { profile, projects } from "../data/profile.js";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";

const filters = [
  { id: "all", label: "Todos" },
  { id: "own", label: "Próprios" },
  { id: "client", label: "Para clientes" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(false);
  const gridRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const list = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  // dispara a animação na primeira vez que a grade aparece na tela
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // [anime.js] cards entram em sequência (stagger) ao aparecer e ao trocar o filtro
  useEffect(() => {
    if (!visible || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".project-card");
    if (reduced) {
      cards.forEach((c) => (c.style.opacity = 1));
      return;
    }
    const anim = animate(cards, {
      opacity: [0, 1],
      translateY: [48, 0],
      scale: [0.94, 1],
      filter: ["blur(10px)", "blur(0px)"],
      duration: 900,
      delay: stagger(90),
      ease: "outQuart",
    });
    return () => anim.pause?.();
  }, [visible, filter, reduced]);

  return (
    <section id="projetos" className="relative px-5 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          title="Projetos com problemas, decisões e código."
          description="Em cada projeto deixo claro o que está implementado e o que ainda é demonstração ou próximo passo."
        />

        {/* abas de filtro com pílula deslizante (Motion layoutId) */}
        <div role="tablist" aria-label="Filtrar projetos" className="mb-10 inline-flex flex-wrap gap-1 rounded-full border border-white/[0.07] bg-ink-2 p-1">
          {filters.map((f) => {
            const count = f.id === "all" ? projects.length : projects.filter((p) => p.kind === f.id).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors sm:px-5 ${active ? "text-fog" : "text-mist hover:text-fog"}`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-0 rounded-full border border-white/10 bg-white/[0.08]"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {f.label} <span className="ml-1 font-mono text-xs text-dim">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <a
          href={`${profile.links.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="group mt-12 flex items-center justify-between rounded-3xl border border-white/[0.07] bg-gradient-to-r from-neon-blue/10 via-neon-violet/10 to-transparent px-6 py-5 transition-colors hover:border-neon-violet/40"
        >
          <span>
            <span className="block font-display text-lg font-semibold text-fog">Quer ver outros experimentos?</span>
            <span className="text-sm text-mist">Todos os repositórios estão no meu GitHub.</span>
          </span>
          <LuArrowUpRight className="size-6 text-fog transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>
    </section>
  );
}
