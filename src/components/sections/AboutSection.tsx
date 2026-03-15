"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, BookOpen, Target, Coffee } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

const highlights = [
  {
    icon: GraduationCap,
    label: "ETEC",
    desc: "Desenvolvimento de Sistemas",
  },
  {
    icon: BookOpen,
    label: "PROA Profissão",
    desc: "Java & Back-end",
  },
  {
    icon: Target,
    label: "Foco",
    desc: "Transição para o mercado",
  },
  {
    icon: Coffee,
    label: "Combustível",
    desc: "Café + código",
  },
];

export default function AboutSection() {
  const imgRef = useRef(null);
  const isInView = useInView(imgRef, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="sobre" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-crimson/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute -inset-4 rounded-2xl border border-gold/10 animate-pulse-gold" />
              <div className="absolute -inset-8 rounded-3xl border border-gold/5" />

              {/* Photo placeholder */}
              <div className="relative w-64 h-80 rounded-2xl overflow-hidden border border-gold/30 shadow-gold">
                {/* Gradient placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#111] to-[#0a0a0a]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(139,0,0,0.3),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(212,175,55,0.15),transparent_60%)]" />

                {/* Avatar initials */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-7xl font-black text-gradient opacity-60">
                    JP
                  </span>
                  <span className="text-white/20 text-xs tracking-widest uppercase font-body mt-2">
                    Foto em breve
                  </span>
                </div>

                {/* Bottom tag */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#0a0a0a] to-transparent">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white/50 text-xs font-body">
                      Disponível para contratação
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 bg-[#111] border border-gold/30 rounded-xl px-4 py-2.5 shadow-gold-sm"
              >
                <div className="text-xs text-white/40 font-body">Cursando</div>
                <div className="text-sm font-semibold text-gradient-gold font-body">
                  Java ☕
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text column */}
          <div>
            <SectionTitle
              eyebrow="Quem sou eu"
              title="Sobre"
              highlight="mim"
            />

            <div className="space-y-4 text-white/55 font-body text-base leading-relaxed">
              <p>
                Olá! Sou <span className="text-white font-medium">João Pedro</span>, um desenvolvedor em formação
                apaixonado por tecnologia e resolução de problemas. Me formei em{" "}
                <span className="text-gold/80">Desenvolvimento de Sistemas pela ETEC</span>, onde construí uma
                base sólida em lógica, banco de dados e desenvolvimento web.
              </p>
              <p>
                Atualmente, estou no curso{" "}
                <span className="text-gold/80">PROA Profissão</span> aprofundando
                meus conhecimentos em <span className="text-white font-medium">Java e back-end</span>, com foco
                em construir aplicações robustas e escaláveis com Spring Boot.
              </p>
              <p>
                Minha missão é clara: entrar no mercado de tecnologia e contribuir
                com soluções que fazem diferença. Sou movido por desafios, curioso por
                natureza e acredito que o aprendizado constante é o maior diferencial
                de qualquer desenvolvedor.
              </p>
            </div>

            {/* Highlights grid */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-[#111] border border-white/5 rounded-xl p-3.5 flex items-center gap-3 hover:border-gold/20 transition-colors"
                >
                  <div className="p-2 bg-crimson/10 rounded-lg">
                    <h.icon size={16} className="text-gold/70" />
                  </div>
                  <div>
                    <div className="text-white/80 text-sm font-semibold font-body">
                      {h.label}
                    </div>
                    <div className="text-white/35 text-xs font-body">{h.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
