import { m } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { LionMark } from "../brand/Ornaments";
import { TechIcon } from "../../lib/techIcons";
import { riseInStaggered, VIEWPORT_ONCE } from "../../lib/animations";
import type { Project } from "../../types/project";
import { Chip } from "./Chip";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const hasLion = project.title === "El Señor de la Merced";

  return (
    <m.article
      variants={riseInStaggered(index)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      whileHover={{
        x: -4,
        y: -4,
        boxShadow: "10px 10px 0px #041E42",
        transition: { duration: 0.22 },
      }}
      className="brutal-card brutal-card-lg flex h-full flex-col justify-between bg-white p-6 text-ink"
    >
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center border-[3px] border-ink bg-cavs-navy text-paper shadow-brutal-sm">
            <TechIcon tech={project.tech[0]} size={22} />
          </span>
          <div className="flex flex-wrap items-center justify-end gap-2">
            {hasLion && <LionMark size={40} primary="#14110F" accent="#14110F" />}
            {project.featured && (
              <span className="border-2 border-ink bg-cavs-gold px-2 py-1 text-[10px] font-bold uppercase tracking-[1px] text-ink">
                Destacado
              </span>
            )}
          </div>
        </div>

        <h3 className="headline-md mb-3">{project.title}</h3>
        <p className="body-sm mb-5 text-ink-muted">{project.description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Chip key={tech} inner tone="paper">
              {tech}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t-[3px] border-ink pt-5">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-3 py-2 text-xs font-bold uppercase tracking-wider text-ink shadow-brutal-sm transition-transform duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px]"
        >
          <Code2 size={15} strokeWidth={2.5} aria-hidden="true" />
          Código
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-ink bg-cavs-wine px-3 py-2 text-xs font-bold uppercase tracking-wider text-paper shadow-brutal-sm transition-transform duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px]"
          >
            <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
            Demo
          </a>
        )}
      </div>
    </m.article>
  );
};
