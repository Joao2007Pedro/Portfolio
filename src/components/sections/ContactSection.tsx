"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

const contacts = [
  {
    name: "GitHub",
    handle: "@Joao2007Pedro",
    href: "https://github.com/Joao2007Pedro",
    icon: Github,
    desc: "Veja meu código",
  },
  {
    name: "LinkedIn",
    handle: "in/jpe7dev",
    href: "https://linkedin.com/in/jpe7dev",
    icon: Linkedin,
    desc: "Conecte-se comigo",
  },
  {
    name: "E-mail",
    handle: "pedropedrinho201617@gmail.com",
    href: "mailto:pedropedrinho201617@gmail.com",
    icon: Mail,
    desc: "Mande uma mensagem",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="contato" className="relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(139,0,0,0.12),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_80%,rgba(212,175,55,0.05),transparent)] pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <SectionTitle
          eyebrow="Vamos conversar"
          title="Entre em"
          highlight="contato"
          center
          subtitle="Estou aberto a oportunidades, freelas e parcerias. Não hesite em falar comigo!"
        />

        {/* CTA headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-2 mb-12"
        >
          <p className="font-display text-2xl md:text-3xl italic text-white/20 leading-relaxed">
            &ldquo;A melhor oportunidade começa com um{" "}
            <span className="text-gradient-gold not-italic font-bold">olá</span>.&rdquo;
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group relative bg-[#0f0f0f] border border-white/8 rounded-2xl p-5 flex items-center gap-4 hover:border-gold/40 transition-all duration-300 hover:shadow-gold-sm text-left overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_0%_50%,rgba(212,175,55,0.06),transparent_60%)]" />

                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gold/8 border border-gold/15 flex items-center justify-center group-hover:bg-gold/15 group-hover:border-gold/30 transition-all duration-300">
                  <Icon size={18} className="text-gold/60 group-hover:text-gold transition-colors duration-300" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-white/70 font-body text-sm font-semibold group-hover:text-white transition-colors">
                    {c.name}
                  </div>
                  <div className="text-white/30 font-body text-xs truncate mt-0.5 group-hover:text-white/50 transition-colors">
                    {c.handle}
                  </div>
                  <div className="text-white/20 font-body text-xs mt-1">
                    {c.desc}
                  </div>
                </div>

                <ArrowUpRight
                  size={14}
                  className="flex-shrink-0 text-white/20 group-hover:text-gold/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                />
              </motion.a>
            );
          })}
        </div>

        {/* Final note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 text-white/20 text-sm font-body"
        >
          Respondo em até 24 horas 🤝
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
