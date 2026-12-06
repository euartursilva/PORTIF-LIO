import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LuMenu, LuX } from "react-icons/lu";
import { nav } from "../data/profile.js";
import AsaLogo from "./ui/AsaLogo.jsx";

// Navegação fixa: fica translúcida ao rolar, destaca a seção visível
// e desliza uma pílula até o item ativo (Motion layoutId).
export default function Navbar({ onContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        aria-label="Principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled
            ? "border-white/10 bg-ink/70 shadow-[0_8px_40px_-12px_rgb(79_124_255/0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#topo" className="flex items-center gap-2 rounded-full px-2 py-1" aria-label="Voltar ao topo">
          <AsaLogo className="h-6 w-auto" />
          <span className="font-display text-lg font-semibold tracking-tight">artur</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                  active === item.id ? "text-fog" : "text-mist hover:text-fog"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onContact}
            className="hidden rounded-full bg-fog px-5 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 sm:block"
          >
            Fale comigo
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-fog md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <LuX size={18} /> : <LuMenu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/10 bg-ink-2/95 p-3 backdrop-blur-xl md:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-fog hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onContact();
              }}
              className="mt-2 w-full rounded-2xl bg-fog px-4 py-3 font-semibold text-ink"
            >
              Fale comigo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
