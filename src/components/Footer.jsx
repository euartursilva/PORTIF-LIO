import { profile } from "../data/profile.js";
import AsaLogo from "./ui/AsaLogo.jsx";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] px-5 pt-16 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <AsaLogo className="h-10 w-auto" />
        {/* nome gigante que some no rodapé */}
        <p
          aria-hidden="true"
          className="font-display text-[clamp(3rem,13vw,10rem)] leading-none font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.12)]"
        >
          Artur Silva
        </p>
        <p className="text-sm text-dim">
          © {new Date().getFullYear()} {profile.name} · Feito com React, Tailwind CSS, anime.js e Motion.
        </p>
      </div>
    </footer>
  );
}
