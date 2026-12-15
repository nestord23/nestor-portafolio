import { m } from "framer-motion";
import { Braces, Code2, Eye, GitBranch, Layout, Palette, Terminal, Workflow } from "lucide-react";
import { LionMark } from "../brand/Ornaments";
import { SectionLabel } from "../ui/SectionLabel";
import { SectionHeader } from "../ui/SectionHeader";
import { SkillCard, type SkillCategory } from "../ui/SkillCard";
import { CountUp } from "../ui/CountUp";
import { riseIn, riseInStaggered, VIEWPORT_ONCE } from "../../lib/animations";

const SKILL_CATEGORIES: SkillCategory[] = [
  { title: "Lenguajes", icon: Code2, skills: ["JavaScript ES6+", "TypeScript", "HTML5", "CSS3", "C#"] },
  { title: "Frontend", icon: Layout, skills: ["React", "Angular (básico)", "Tailwind CSS", "Sass", "Redux"] },
  { title: "Backend y APIs", icon: Terminal, skills: ["Node.js", "Rust", "REST", "Fetch API", "Axios"] },
  { title: "Herramientas", icon: GitBranch, skills: ["Git", "GitHub", "Vite", "Webpack", "NPM", "Linux"] },
  { title: "Diseño", icon: Palette, skills: ["Responsive Design", "UX/UI", "Figma"] },
  { title: "Metodologías", icon: Eye, skills: ["Scrum", "Ágil"] },
];

const COMPACT_CATEGORIES: SkillCategory[] = [
  {
    title: "Construcción",
    icon: Braces,
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "Rust", "C#", "HTML5", "CSS3"],
  },
  {
    title: "Oficio y equipo",
    icon: Workflow,
    skills: ["Git", "Vite", "Tailwind", "Figma", "Scrum", "APIs REST", "UX/UI"],
  },
];

const STATS = [
  { value: 2, prefix: "+", label: "Años de experiencia" },
  { value: 15, prefix: "+", label: "Proyectos completados" },
  { value: 5, prefix: "", label: "Certificaciones técnicas" },
];

const About = () => (
  <section id="sobre-mi" className="relative overflow-hidden bg-heat-red py-10 text-paper md:py-20">
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -left-8 -top-16 font-anton text-[170px] leading-none text-heat-black opacity-20 md:text-[300px]"
    >
      6
    </span>

    <div className="section-shell relative z-10">
      <SectionLabel tone="gold" className="mb-6">02 · Perfil y arena</SectionLabel>
      <SectionHeader
        title="Sobre mí"
        subtitle="Desarrollador Full Stack formado en la Universidad Mariano Gálvez de Guatemala. Trabajo con metodologías ágiles, gestiono el código con Git y escribo código claro que otros puedan mantener."
        titleClassName="text-paper"
        subtitleClassName="text-paper/90"
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <m.article
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="brutal-card relative p-6 text-ink md:p-8 lg:col-span-7"
        >
          <div aria-hidden="true" className="absolute right-5 top-5">
            <LionMark size={48} primary="#860038" accent="#FDBB30" />
          </div>
          <h3 className="headline-lg mb-6 pr-14">Código claro, equipo claro</h3>
          <div className="space-y-4 body-md text-ink-muted">
            <p>
              Desarrollo aplicaciones web con <strong className="text-cavs-wine">React</strong>,{" "}
              <strong className="text-cavs-wine">TypeScript</strong>,{" "}
              <strong className="text-cavs-wine">Node.js</strong> y{" "}
              <strong className="text-cavs-wine">Rust</strong>. Construyo interfaces responsivas,
              integro APIs REST y creo componentes reutilizables.
            </p>
            <p>
              Estudiante de Ingeniería en Sistemas en la Universidad Mariano Gálvez de Guatemala.
              Trabajo bajo metodologías ágiles como Scrum, gestiono versiones con Git y colaboro
              con equipos multidisciplinarios.
            </p>
          </div>
        </m.article>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {STATS.map((stat, index) => (
            <m.div
              key={stat.label}
              variants={riseInStaggered(index)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="flex items-center justify-between gap-4 border-4 border-ink bg-heat-black p-5 text-paper shadow-brutal-sm"
            >
              <span className="label-sm max-w-[110px] leading-tight">{stat.label}</span>
              <span className="font-anton text-5xl leading-none text-heat-yellow md:text-6xl">
                <CountUp value={stat.value} prefix={stat.prefix} />
              </span>
            </m.div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="headline-lg mb-8 text-paper">Habilidades</h3>
        <div className="grid gap-6 md:hidden">
          {COMPACT_CATEGORIES.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
