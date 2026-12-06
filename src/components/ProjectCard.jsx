import { LuArrowUpRight, LuCode } from "react-icons/lu";
import ProjectThumb from "./ProjectThumb.jsx";

// [Coconut UI] card de projeto: imagem, título, descrição, tags e botão.
// Hover: sobe levemente e a borda ganha um brilho que segue o cursor (.card-glow).
export default function ProjectCard({ project, index }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const external = project.link.href.startsWith("http");

  return (
    <article
      onMouseMove={onMove}
      className="project-card card-glow group flex h-full flex-col rounded-[1.75rem] border border-white/[0.07] bg-ink-2 p-2 opacity-0 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(139_92_246/0.55)]"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-[1.35rem]">
        <ProjectThumb project={project} index={index} />
      </div>

      <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="text-neon-violet">{project.area}</span>
          <span className="text-dim">·</span>
          <span className="text-dim">{project.status}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-fog">{project.title}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mist">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-mist">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-2">
          <a
            href={project.link.href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-fog px-4 py-2.5 text-sm font-semibold text-ink transition-all hover:bg-white hover:shadow-[0_0_24px_-4px_rgb(255_255_255/0.5)] active:scale-95"
          >
            {project.link.label}
            <LuArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noreferrer"
              aria-label={`Código de ${project.title}`}
              title="Ver código"
              className="grid size-10 place-items-center rounded-full border border-white/15 text-fog transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <LuCode />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
