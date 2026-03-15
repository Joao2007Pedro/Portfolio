"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink, Plane, Stethoscope, Code2, Scissors } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";

const projects = [
  {
    id: 1,
    icon: Plane,
    name: "FasTravel",
    subtitle: "Plataforma de Viagens",
    description:
      "Site moderno de viagens com interface intuitiva para busca e reserva de destinos. Design responsivo com foco em experiência do usuário e apresentação visual de pacotes turísticos.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive"],
    github: "https://github.com/Joao2007Pedro/FasTravel",
    demo: null,
    accent: "crimson",
    featured: true,
  },
  {
    id: 2,
    icon: Stethoscope,
    name: "Agente Odonto",
    subtitle: "Sistema de Agendamento Odontológico",
    description:
      "Sistema completo para clínicas odontológicas com gerenciamento de consultas, cadastro de pacientes e dashboard administrativo. API REST com Spring Boot e frontend em React.",
    stack: ["Java", "Spring Boot", "React", "MySQL", "REST API"],
    github: null,
    demo: null,
    accent: "gold",
    featured: true,
  },
  {
    id: 3,
    icon: Code2,
    name: "Portfólio Pessoal",
    subtitle: "Este portfólio",
    description:
      "Portfólio pessoal desenvolvido para apresentar habilidades, projetos e trajetória profissional. Construído com Next.js 14, Tailwind CSS e animações com Framer Motion.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Joao2007Pedro/Portfolio",
    demo: null,
    accent: "neutral",
    featured: false,
  },
  {
    id: 4,
    icon: Scissors,
    name: "Barber Schedule",
    subtitle: "Sistema de Agendamento para Barbearia",
    description:
      "Sistema em desenvolvimento para clientes agendarem horários, barbeiros gerenciarem agenda e administradores controlarem serviços, usuários e confirmações por e-mail em um fluxo centralizado.",
    stack: ["Node.js", "Express", "MySQL", "React", "Tailwind CSS", "Docker"],
    github: null,
    demo: null,
    accent: "crimson",
    featured: false,
  },
];

const accentMap = {
  crimson: {
    border: "border-crimson/40",
    hoverBorder: "hover:border-crimson/80",
    badge: "bg-crimson/15 text-crimson-light border-crimson/30",
    glow: "hover:shadow-crimson",
    tag: "text-crimson-light",
  },
  gold: {
    border: "border-gold/30",
    hoverBorder: "hover:border-gold/70",
    badge: "bg-gold/10 text-gold/80 border-gold/30",
    glow: "hover:shadow-gold",
    tag: "text-gold",
  },
  neutral: {
    border: "border-white/10",
    hoverBorder: "hover:border-gold/30",
    badge: "bg-white/5 text-white/50 border-white/10",
    glow: "hover:shadow-gold-sm",
    tag: "text-white/40",
  },
};

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <SectionWrapper id="projetos" className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_50%,rgba(212,175,55,0.04),transparent)] pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <SectionTitle
          eyebrow="Trabalhos"
          title="Projetos"
          highlight="desenvolvidos"
          subtitle="Uma seleção dos projetos que construí e dos que estão em fase final de desenvolvimento durante minha jornada de aprendizado."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {/* Featured project — spans full width on first item */}
          {projects.map((project, i) => {
            const a = accentMap[project.accent as keyof typeof accentMap];
            const Icon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`group relative bg-[#0f0f0f] rounded-2xl border ${a.border} ${a.hoverBorder} ${a.glow} transition-all duration-400 overflow-hidden flex flex-col ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                {/* Top glow band */}
                <div
                  className={`h-px w-full bg-gradient-to-r ${
                    project.accent === "crimson"
                      ? "from-transparent via-crimson/60 to-transparent"
                      : project.accent === "gold"
                      ? "from-transparent via-gold/40 to-transparent"
                      : "from-transparent via-white/10 to-transparent"
                  }`}
                />

                <div className={`p-6 flex flex-col flex-1 ${i === 0 ? "md:flex-row md:gap-8" : ""}`}>
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      i === 0 ? "md:mb-0" : ""
                    } ${
                      project.accent === "crimson"
                        ? "bg-crimson/15 border border-crimson/30"
                        : project.accent === "gold"
                        ? "bg-gold/10 border border-gold/20"
                        : "bg-white/5 border border-white/10"
                    }`}
                  >
                    <Icon
                      size={22}
                      className={
                        project.accent === "crimson"
                          ? "text-crimson-light"
                          : project.accent === "gold"
                          ? "text-gold"
                          : "text-white/40"
                      }
                    />
                  </div>

                  <div className="flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                          {project.name}
                        </h3>
                        <p className={`text-xs font-body tracking-wide ${a.tag} mt-0.5`}>
                          {project.subtitle}
                        </p>
                      </div>
                      {project.featured && (
                        <span className="flex-shrink-0 text-[10px] font-body tracking-widest uppercase px-2 py-1 rounded border border-gold/20 text-gold/50">
                          Destaque
                        </span>
                      )}
                    </div>

                    <p className="text-white/45 font-body text-sm leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Stack badges */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-body px-2.5 py-1 rounded-full border ${a.badge}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-auto">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-body text-white/50 hover:text-white border border-white/10 hover:border-white/30 rounded-lg transition-all duration-200"
                        >
                          <Github size={13} />
                          Ver código
                        </a>
                      ) : (
                        <span className="flex items-center gap-2 px-4 py-2 text-xs font-body text-white/25 border border-white/5 rounded-lg cursor-default">
                          <Github size={13} />
                          Repositório em breve
                        </span>
                      )}
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-2 px-4 py-2 text-xs font-body rounded-lg transition-all duration-200 ${
                            project.accent === "crimson"
                              ? "bg-crimson/20 text-crimson-light hover:bg-crimson/30 border border-crimson/30"
                              : project.accent === "gold"
                              ? "bg-gold/10 text-gold/80 hover:bg-gold/20 border border-gold/20"
                              : "bg-white/5 text-white/40 hover:bg-white/10 border border-white/10"
                          }`}
                        >
                          <ExternalLink size={13} />
                          Ver demo
                        </a>
                      ) : (
                        <span
                          className={`flex items-center gap-2 px-4 py-2 text-xs font-body rounded-lg border cursor-default ${
                            project.accent === "crimson"
                              ? "bg-crimson/10 text-crimson-light/70 border-crimson/20"
                              : project.accent === "gold"
                              ? "bg-gold/10 text-gold/70 border-gold/20"
                              : "bg-white/5 text-white/30 border-white/10"
                          }`}
                        >
                          <ExternalLink size={13} />
                          Em desenvolvimento
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* More projects coming */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <a
            href="https://github.com/Joao2007Pedro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/30 hover:text-gold/60 text-sm font-body transition-colors animated-underline"
          >
            <Github size={14} />
            Ver todos os repositórios no GitHub
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
