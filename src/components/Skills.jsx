import { LuAccessibility, LuEye, LuLayers, LuShieldCheck, LuSparkles } from "react-icons/lu";
import SectionHeading from "./ui/SectionHeading.jsx";
import SkillsChart from "./SkillsChart.jsx";
import InView from "./motion-primitives/InView.jsx";

// Habilidades: gráfico de evidências (Bklit UI) + como cada uma aparece na prática.
const practice = [
  {
    icon: LuLayers,
    title: "Interfaces web",
    text: "HTML, CSS e JavaScript no Orbit Reply e no Sentinel AI; React, TypeScript e Vite no Alarme de Sucesso.",
  },
  {
    icon: LuEye,
    title: "Visão computacional",
    text: "Python, OpenCV, MediaPipe e Pygame para transformar gestos em movimento no projeto dos cubos.",
  },
  {
    icon: LuSparkles,
    title: "Produto e integração",
    text: "Busca, revisão e exportação em CSV no Radar Local; publicação estática com GitHub Pages.",
  },
  {
    icon: LuShieldCheck,
    title: "Cybersecurity",
    text: "Área que mais me atrai hoje. No Sentinel AI explorei como organizar arquitetura, detecção e incidentes em um painel (conceitual), e sigo estudando segurança de aplicações.",
  },
  {
    icon: LuAccessibility,
    title: "Acessibilidade",
    text: "Foco visível, textos alternativos e respeito a quem prefere reduzir movimento, como neste site.",
  },
];

export default function Skills() {
  return (
    <section id="habilidades" className="relative px-5 py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-[70%] -translate-x-1/2 rounded-full bg-neon-violet/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          title="Ferramentas e evidências reais."
          description="Em vez de notas percentuais, mostro quantos projetos usam cada tecnologia e como aplico cada habilidade."
        />
        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <InView>
            <SkillsChart />
          </InView>
          <ul className="grid gap-3">
            {practice.map(({ icon: Icon, title, text }, i) => (
              <InView key={title} as="li" delay={0.1 + i * 0.1} y={16}>
                <div className="flex h-full gap-4 rounded-3xl border border-white/[0.07] bg-ink-2 p-5 transition-colors hover:border-neon-blue/40">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon-blue/25 to-neon-violet/25 text-fog">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-fog">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
                  </div>
                </div>
              </InView>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
