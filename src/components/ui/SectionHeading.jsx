import TextEffect from "../motion-primitives/TextEffect.jsx";
import InView from "../motion-primitives/InView.jsx";

// Título de seção padrão: número da seção (a página é lida em ordem),
// título com Text Effect e descrição opcional.
export default function SectionHeading({ index, title, description, align = "left" }) {
  const center = align === "center";
  return (
    <div className={`mb-12 max-w-3xl sm:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <InView y={12}>
        <span className="font-mono text-sm text-neon-violet">{index}</span>
      </InView>
      <TextEffect
        as="h2"
        className="mt-3 font-display text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-fog sm:text-6xl"
      >
        {title}
      </TextEffect>
      {description && (
        <InView delay={0.15}>
          <p className="mt-5 text-lg leading-relaxed text-mist">{description}</p>
        </InView>
      )}
    </div>
  );
}
