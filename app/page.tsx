"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import StickyWord from "./components/StickyWord";
import Scribble from "./components/Scribble";

export default function Page(){
  const [ready, setReady] = useState(false);
  useEffect(()=>{ const t = setTimeout(()=>setReady(true), 40); return ()=>clearTimeout(t); },[]);

  return (
    <main className="relative overflow-x-clip">
      <div className="fixed inset-0 -z-10 paper-bg" />

      <Scribble d="M10 30 Q 95 10 170 30" delay={.2} x={40} y={220} />
      <Scribble d="M15 15 L165 45" delay={.8} x={320} y={680} />
      <Scribble d="M20 45 C 60 10, 120 10, 160 45" delay={1.2} x={960} y={140} />

      <nav className="sticky top-0 z-20 mix-blend-difference text-white/90">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="tracking-[0.25em] text-xs font-semibold">MIGUEL DA HORA</a>
          <div className="hidden md:flex gap-6 text-[11px] tracking-widest uppercase">
            <a href="#about">about</a><a href="#work">work</a><a href="#contact">contact</a>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 pt-[18vh] pb-[14vh]">
        <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: ready?1:0, y: ready?0:8 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[12vw] leading-[0.85] font-display font-semibold">
          Project Sheet
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: ready?1:0, y: ready?0:6 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: .1 }}
          className="max-w-2xl mt-6 text-lg text-ink/80">
          Estética de papel quadriculado, blocos tipográficos e rabiscos animados — tudo leve e pronto para Vercel.
        </motion.p>
      </section>

      <StickyWord word="VISÃO" />
      <StickyWord word="IMPACTO" />

      <section id="about" className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-6">
        {[
          ["Rabiscos Dinâmicos", "Traços animados que parecem feitos à mão."],
          ["Escrita ao Vivo", "Títulos que surgem como escrita."],
          ["Paper Grid", "Layout inspirado em caderno de projeto."]
        ].map(([t, d], i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: .55, delay: i*.08 }}
            className="relative border-2 border-ink p-6 bg-white/70">
            <div className="absolute -top-2 -left-2 -z-10 border-2 border-ink w-full h-full" />
            <h3 className="font-display text-xl font-bold mb-2">{t}</h3>
            <p className="text-sm text-ink/80">{d}</p>
          </motion.div>
        ))}
      </section>

      <section id="work" className="max-w-7xl mx-auto px-6 py-24">
        <div className="border-2 border-ink p-8 md:p-12 bg-white/80">
          <h3 className="font-display text-4xl md:text-5xl font-bold">Bora encontrar o seu impacto real_</h3>
          <p className="text-ink/80 max-w-2xl mt-3">Publica na Vercel em 1 clique. Depois conecto formulário e ajusto sua identidade.</p>
          <a href="#contact" className="inline-block mt-6 border-2 border-ink px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-white transition">Falar com Miguel</a>
        </div>
      </section>

      <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
        <h4 className="font-display text-4xl font-bold mb-6">Vamos conversar</h4>
        <form className="grid gap-4 border-2 border-ink p-6 bg-white/80">
          <input className="border-b-2 border-ink bg-transparent px-2 py-1" placeholder="Nome" />
          <input type="email" className="border-b-2 border-ink bg-transparent px-2 py-1" placeholder="Email" />
          <textarea rows={4} className="border-2 border-ink bg-transparent px-2 py-1" placeholder="Mensagem" />
          <button type="button" className="border-2 border-ink px-4 py-2 font-bold hover:bg-ink hover:text-white transition">Enviar</button>
          <p className="text-xs text-ink/60">* Estático por enquanto. Posso conectar via Resend/EmailJS.</p>
        </form>
      </section>

      <footer className="border-t-2 border-ink">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between text-xs">
          <p className="tracking-[0.25em]">MIGUEL DA HORA</p>
          <span>© {new Date().getFullYear()} • Paper XP</span>
        </div>
      </footer>
    </main>
  );
}
