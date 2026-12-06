// Imagem do card. Enquanto não houver screenshot (image: null em profile.js),
// mostra um placeholder gerado: janela de navegador para sites de clientes
// e janela de código para projetos próprios.
const palettes = [
  ["#4f7cff", "#8b5cf6"],
  ["#8b5cf6", "#d16bff"],
  ["#38d9f5", "#4f7cff"],
  ["#d16bff", "#4f7cff"],
];

export default function ProjectThumb({ project, index }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Tela do projeto ${project.title}`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }

  const [a, b] = palettes[index % palettes.length];
  const isClient = project.kind === "client";

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden transition-transform duration-700 group-hover:scale-[1.04]"
      style={{
        background: `radial-gradient(120% 90% at 0% 0%, ${a}55, transparent 60%), radial-gradient(100% 80% at 100% 100%, ${b}50, transparent 55%), #101018`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-white/10 border-b-0 bg-ink/70 shadow-2xl backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1.5">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[10px] text-dim">
            {isClient ? project.link.href.replace("https://", "") : `~/${project.slug}`}
          </span>
        </div>
        {isClient ? (
          <div className="p-4">
            <div className="h-2 w-16 rounded-full" style={{ background: a }} />
            <p className="mt-3 font-display text-xl leading-tight font-bold text-fog">{project.title}</p>
            <p className="mt-1 text-[11px] text-mist">{project.area}</p>
            <div className="mt-4 flex gap-2">
              <span className="h-5 w-16 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
              <span className="h-5 w-12 rounded-full border border-white/15" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-10 rounded-lg bg-white/[0.06]" />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2 p-4 font-mono text-[11px] leading-relaxed">
            <p>
              <span style={{ color: b }}>const</span> <span className="text-fog">projeto</span>{" "}
              <span className="text-dim">=</span> <span className="text-neon-cyan">"{project.title}"</span>
            </p>
            <p>
              <span style={{ color: b }}>const</span> <span className="text-fog">stack</span>{" "}
              <span className="text-dim">= [</span>
            </p>
            {project.tags.slice(0, 3).map((t) => (
              <p key={t} className="pl-4 text-neon-cyan/80">
                "{t}",
              </p>
            ))}
            <p className="text-dim">]</p>
          </div>
        )}
      </div>
    </div>
  );
}
