"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

const skills = [
  {
    name: "Java",
    icon: "☕",
    level: "Aprendendo",
    color: "from-orange-900/40 to-orange-800/20",
    border: "border-orange-700/30",
  },
  {
    name: "Spring Boot",
    icon: "🍃",
    level: "Básico",
    color: "from-green-900/30 to-green-800/10",
    border: "border-green-700/30",
  },
  {
    name: "HTML",
    icon: "🌐",
    level: "Intermediário",
    color: "from-red-900/30 to-red-800/10",
    border: "border-red-700/30",
  },
  {
    name: "CSS",
    icon: "🎨",
    level: "Intermediário",
    color: "from-blue-900/30 to-blue-800/10",
    border: "border-blue-700/30",
  },
  {
    name: "JavaScript",
    icon: "⚡",
    level: "Intermediário",
    color: "from-yellow-900/30 to-yellow-800/10",
    border: "border-yellow-700/30",
  },
  {
    name: "React / Vite",
    icon: "⚛️",
    level: "Básico",
    color: "from-cyan-900/30 to-cyan-800/10",
    border: "border-cyan-700/30",
  },
  {
    name: "Next.js",
    icon: "▲",
    level: "Básico",
    color: "from-gray-800/40 to-gray-700/10",
    border: "border-gray-600/30",
  },
  {
    name: "NestJS",
    icon: "🐱",
    level: "Explorando",
    color: "from-red-900/30 to-pink-900/10",
    border: "border-red-700/30",
  },
  {
    name: "SQL",
    icon: "🗄️",
    level: "Intermediário",
    color: "from-indigo-900/30 to-indigo-800/10",
    border: "border-indigo-700/30",
  },
  {
    name: "MySQL",
    icon: "🐬",
    level: "Intermediário",
    color: "from-blue-900/30 to-blue-800/10",
    border: "border-blue-600/30",
  },
  {
    name: "Git",
    icon: "🌿",
    level: "Intermediário",
    color: "from-orange-900/30 to-red-900/10",
    border: "border-orange-700/30",
  },
  {
    name: "TypeScript",
    icon: "🔷",
    level: "Básico",
    color: "from-blue-900/30 to-blue-800/10",
    border: "border-blue-600/30",
  },
];

const levelColor: Record<string, string> = {
  "Aprendendo": "text-gold",
  "Básico": "text-green-400/70",
  "Intermediário": "text-blue-400/70",
  "Explorando": "text-purple-400/70",
};

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="habilidades" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(139,0,0,0.07),transparent)] pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <SectionTitle
          eyebrow="Tecnologias"
          title="Minhas"
          highlight="habilidades"
          subtitle="Ferramentas e tecnologias que uso para transformar ideias em código."
          center
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`group relative bg-gradient-to-br ${skill.color} border ${skill.border} rounded-2xl p-4 flex flex-col items-center gap-2.5 card-hover hover:border-gold/40 overflow-hidden`}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.08),transparent_70%)]" />

              <span className="text-3xl">{skill.icon}</span>
              <div className="text-center">
                <div className="font-body font-semibold text-white/80 text-sm">
                  {skill.name}
                </div>
                <div className={`text-xs mt-0.5 font-body ${levelColor[skill.level] || "text-white/30"}`}>
                  {skill.level}
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-gold/30 rotate-45" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10 text-white/25 text-sm font-body italic"
        >
          Em constante aprendizado — novas tecnologias sempre chegando ✨
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
