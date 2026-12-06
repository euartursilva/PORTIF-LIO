import { useState } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ContactDialog from "./components/ContactDialog.jsx";

export default function App() {
  // O diálogo "Fale comigo" pode ser aberto pelo hero, pela navbar e pelo contato.
  const [dialogOpen, setDialogOpen] = useState(false);
  const openDialog = () => setDialogOpen(true);

  return (
    // reducedMotion="user": o Motion desliga transformações para quem pediu menos movimento
    <MotionConfig reducedMotion="user">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fog focus:px-4 focus:py-2 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Navbar onContact={openDialog} />
      <main id="conteudo">
        <Hero onContact={openDialog} />
        <About />
        <Projects />
        <Skills />
        <Contact onContact={openDialog} />
      </main>
      <Footer />
      <ContactDialog isOpen={dialogOpen} onClose={() => setDialogOpen(false)} />
    </MotionConfig>
  );
}
