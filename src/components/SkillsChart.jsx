import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "../data/profile.js";

// [Bklit UI] gráfico de barras com brilho neon e tooltip ao passar o mouse.
// Os números não são "notas": são contagens reais de quantos projetos
// do portfólio usam cada tecnologia (calculadas a partir de profile.js).
const IGNORE = new Set(["Web", "Site institucional"]);

function countBy(keyFn) {
  const map = new Map();
  projects.forEach((p) => {
    keyFn(p).forEach((k) => {
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(p.title);
    });
  });
  return [...map.entries()]
    .map(([label, items]) => ({ label, value: items.length, items }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
}

const modes = [
  { id: "tech", label: "Por tecnologia" },
  { id: "area", label: "Por área" },
];

export default function SkillsChart() {
  const [mode, setMode] = useState("tech");
  const [hover, setHover] = useState(null);

  const data = useMemo(() => {
    if (mode === "tech") return countBy((p) => p.tags.filter((t) => !IGNORE.has(t))).slice(0, 10);
    return countBy((p) => [p.kind === "client" ? "Sites para clientes" : p.area]);
  }, [mode]);

  const max = Math.max(...data.map((d) => d.value));
  const ticks = Array.from({ length: max + 1 }, (_, i) => i).filter((t) => max <= 6 || t % 2 === 0);

  return (
    <div className="relative rounded-[2rem] border border-white/[0.07] bg-ink-2 p-5 sm:p-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xl font-semibold text-fog">Projetos por {mode === "tech" ? "tecnologia" : "área"}</p>
          <p className="mt-1 text-sm text-mist">Passe o mouse ou toque nas barras para ver quais projetos entram na conta.</p>
        </div>
        <div role="tablist" className="inline-flex rounded-full border border-white/[0.07] bg-ink p-1">
          {modes.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={mode === m.id}
              onClick={() => {
                setMode(m.id);
                setHover(null);
              }}
              className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${mode === m.id ? "text-fog" : "text-mist hover:text-fog"}`}
            >
              {mode === m.id && (
                <motion.span layoutId="chart-mode" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
              )}
              <span className="relative">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative" onMouseLeave={() => setHover(null)}>
        {/* linhas de grade verticais + eixo X */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-10 left-28 sm:left-36">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-y-0 border-l border-dashed border-white/[0.06]" style={{ left: `${(t / max) * 100}%` }}>
              <span className="absolute -bottom-6 -translate-x-1/2 font-mono text-[11px] text-dim">{t}</span>
            </div>
          ))}
        </div>

        <ul className="relative space-y-2.5">
          {data.map((d, i) => {
            const active = hover === i;
            const dimmed = hover !== null && !active;
            const pct = (d.value / max) * 100;
            return (
              <li key={`${mode}-${d.label}`} className="relative">
                <button
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => setHover(i)}
                  aria-label={`${d.label}: ${d.value} ${d.value === 1 ? "projeto" : "projetos"}`}
                  className="group flex w-full items-center gap-3 text-left outline-none"
                >
                  <span className={`w-25 shrink-0 truncate text-right text-xs transition-colors sm:w-33 sm:text-sm ${active ? "text-fog" : "text-mist"}`}>
                    {d.label}
                  </span>
                  <span className="relative flex h-7 flex-1 items-center pr-10">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
                      className="relative block h-full rounded-r-lg rounded-l-sm transition-opacity duration-300"
                      style={{
                        opacity: dimmed ? 0.35 : 1,
                        background: "linear-gradient(90deg, #4f7cff 0%, #8b5cf6 60%, #d16bff 100%)",
                        boxShadow: active
                          ? "0 0 26px 1px rgb(139 92 246 / 0.75), inset 0 1px 0 rgb(255 255 255 / 0.45)"
                          : "0 0 16px -4px rgb(139 92 246 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.3)",
                      }}
                    >
                      <span className="absolute -right-8 top-1/2 -translate-y-1/2 font-mono text-xs text-fog">{d.value}</span>
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence>
                  {active && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className={`pointer-events-none absolute right-2 z-20 w-56 rounded-2xl border border-white/10 bg-ink/95 p-3 text-left shadow-2xl backdrop-blur ${
                        i > data.length - 4 ? "bottom-9" : "top-9"
                      }`}
                    >
                      <p className="text-sm font-semibold text-fog">{d.label}</p>
                      <p className="text-neon text-xs font-semibold">
                        {d.value} {d.value === 1 ? "projeto" : "projetos"}
                      </p>
                      <ul className="mt-2 space-y-0.5 text-xs text-mist">
                        {d.items.map((t) => (
                          <li key={t}>· {t}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        <div className="h-6" />
      </div>
    </div>
  );
}
