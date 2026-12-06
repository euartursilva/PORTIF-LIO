import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LuX, LuInfo, LuCheck, LuLoaderCircle } from "react-icons/lu";
import { profile } from "../data/profile.js";

// Diálogo "Fale comigo", adaptado do modal "Create community" enviado como referência:
// overlay com brilho, moldura de borda grossa, abas com pílula deslizante (layoutId),
// switch com mola e dois botões em pílula. O envio usa o FormSubmit,
// o mesmo serviço do formulário do portfólio antigo.
const SUBJECTS = ["VAGA", "PROJETO", "IDEIA"];
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

export default function ContactDialog({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("VAGA");
  const [message, setMessage] = useState("");
  const [wantsCall, setWantsCall] = useState(false);
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [touched, setTouched] = useState(false);
  const firstField = useRef(null);

  // Esc fecha, trava a rolagem da página e foca o primeiro campo
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstField.current?.focus(), 250);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [isOpen, onClose]);

  // ao fechar depois de enviar, limpa o formulário
  useEffect(() => {
    if (!isOpen && state === "sent") {
      const t = setTimeout(() => {
        setName("");
        setEmail("");
        setMessage("");
        setWantsCall(false);
        setTouched(false);
        setState("idle");
      }, 400);
      return () => clearTimeout(t);
    }
  }, [isOpen, state]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const valid = name.trim().length > 1 && emailOk && message.trim().length > 4;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid || state === "sending") return;
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Portfólio: ${subject.toLowerCase()} — ${name}`,
          _template: "table",
          _captcha: "false",
          nome: name,
          email,
          assunto: subject.toLowerCase(),
          mensagem: message,
          quer_conversa_por_video: wantsCall ? "sim" : "não",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfólio: ${subject.toLowerCase()}`)}&body=${encodeURIComponent(
    `${message}\n\n${name}${wantsCall ? "\n(Quero marcar uma conversa por vídeo)" : ""}`,
  )}`;

  const inputCls =
    "w-full rounded-[18px] mt-2.5 px-5 py-3.5 outline-none transition-all bg-[#1c1c1c]/50 border border-white/10 text-white placeholder:text-[#555] focus:border-[#EDEDED]/60";

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto p-4 sm:p-6">
          {/* overlay com brilho diagonal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0a]/90 backdrop-blur-sm"
          >
            <div
              className="absolute top-1/2 left-1/2 h-72 w-[140%] -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] bg-neon-violet/25 blur-[80px]"
              style={{ borderRadius: "50%" }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_80%)]" />
          </motion.div>

          {/* caixa do diálogo */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.4 } }}
            className="relative z-50 my-auto w-full max-w-[540px] rounded-[32px] border-[6px] border-[#232323] bg-[#131313]/80 p-5 shadow-2xl backdrop-blur-2xl sm:border-[12px] sm:p-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              {state === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    className="bg-neon grid size-16 place-items-center rounded-full text-white shadow-[0_0_40px_-6px_rgb(139_92_246/0.9)]"
                  >
                    <LuCheck size={30} />
                  </motion.span>
                  <h2 className="mt-6 text-2xl font-medium tracking-tight text-white">Mensagem enviada</h2>
                  <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#8A8A8A]">
                    Obrigado, {name.split(" ")[0]}. Vou responder no e-mail {email}.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-8 rounded-full bg-white px-8 py-3 text-[14px] font-bold text-black transition-all hover:bg-[#eeeeee] active:scale-95"
                  >
                    Fechar
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={false} exit={{ opacity: 0, y: -12 }}>
                  {/* cabeçalho */}
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 id="dialog-title" className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                        Fale comigo
                      </h2>
                      <p className="mt-3 text-[13px] leading-relaxed text-[#696969] sm:mt-4 sm:text-[14px]">
                        Escolha o assunto e escreva em poucas linhas. A mensagem chega direto no meu e-mail.
                      </p>
                    </div>
                    <button
                      type="button"
                      title="Fechar"
                      aria-label="Fechar"
                      onClick={onClose}
                      className="p-1 text-[#888888] transition-colors hover:text-white"
                    >
                      <LuX size={20} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="ml-1 text-[14px] text-[#8A8A8A]">Seu nome</span>
                        <input
                          ref={firstField}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          autoComplete="name"
                          placeholder="Como posso te chamar?"
                          aria-invalid={touched && name.trim().length < 2}
                          className={inputCls}
                        />
                      </label>
                      <label className="block">
                        <span className="ml-1 text-[14px] text-[#8A8A8A]">Seu e-mail</span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          autoComplete="email"
                          placeholder="voce@email.com"
                          aria-invalid={touched && !emailOk}
                          className={inputCls}
                        />
                      </label>
                    </div>

                    {/* abas de assunto com pílula deslizante */}
                    <div>
                      <span className="ml-1 text-[14px] text-[#8A8A8A]">Assunto</span>
                      <div role="radiogroup" className="relative mt-2.5 grid grid-cols-3 rounded-full border border-white/5 bg-[#0A0A0A] p-1">
                        {SUBJECTS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={subject === option}
                            onClick={() => setSubject(option)}
                            className={`relative z-10 py-3.5 text-[11px] font-normal tracking-widest transition-colors duration-300 sm:text-[12px] ${
                              subject === option ? "text-[#EDEDED]" : "text-[#EDEDED]/60 hover:text-[#EDEDED]/90"
                            }`}
                          >
                            {option}
                            {subject === option && (
                              <motion.div
                                layoutId="dialog-subject"
                                className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-[#272727]"
                                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="ml-1 text-[14px] text-[#8A8A8A]">Mensagem</span>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          subject === "VAGA"
                            ? "Qual é a vaga e o que você precisa?"
                            : subject === "PROJETO"
                              ? "Conte sobre o seu negócio e o site que imagina."
                              : "Qual é a ideia?"
                        }
                        aria-invalid={touched && message.trim().length < 5}
                        className={`${inputCls} resize-none`}
                      />
                    </label>

                    {/* switch */}
                    <div className="flex items-center justify-between rounded-[18px] border border-white/10 bg-[#1C1C1C] px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span id="call-label" className="text-[15px] text-[#BCBCBC] sm:text-[16px]">
                          Quero marcar uma conversa por vídeo
                        </span>
                        <span title="Se ligar, eu respondo sugerindo horários." className="cursor-help text-[#666666]">
                          <LuInfo size={16} />
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={wantsCall}
                        aria-labelledby="call-label"
                        onClick={() => setWantsCall((v) => !v)}
                        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-300 ${wantsCall ? "bg-neon" : "bg-[#333333]"}`}
                      >
                        <motion.div
                          animate={{ x: wantsCall ? 19 : 2 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          className="absolute top-0.5 left-0 size-5 rounded-full bg-white"
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {touched && !valid && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-center text-[13px] text-[#ff8a9a]"
                        >
                          Preencha nome, um e-mail válido e a mensagem.
                        </motion.p>
                      )}
                      {state === "error" && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-center text-[13px] text-[#ff8a9a]"
                        >
                          Não consegui enviar agora.{" "}
                          <a href={mailto} className="underline">
                            Envie pelo seu e-mail
                          </a>
                          .
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <p className="pt-2 text-center text-[13px] text-[#666666] sm:text-[14px]">
                      Prefere escrever direto?{" "}
                      <a href={`mailto:${profile.email}`} className="text-[#888888] underline">
                        {profile.email}
                      </a>
                    </p>
                  </div>

                  {/* botões */}
                  <div className="mt-8 flex flex-col-reverse items-center justify-end gap-3 sm:mt-10 sm:flex-row">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full rounded-full border border-white/40 px-8 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white/5 sm:w-auto"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-[14px] font-bold text-black transition-all hover:bg-[#eeeeee] active:scale-95 disabled:opacity-70 sm:w-auto"
                    >
                      {state === "sending" && <LuLoaderCircle className="animate-spin" />}
                      {state === "sending" ? "Enviando…" : "Enviar mensagem"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
