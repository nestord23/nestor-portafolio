import { SawdustFrieze } from "../brand/Ornaments";
import { ProjectCard } from "../ui/ProjectCard";
import { SectionLabel } from "../ui/SectionLabel";
import { SectionHeader } from "../ui/SectionHeader";
import { PROJECTS } from "../../data/projects";

const Projects = () => (
  <section id="proyectos" tabIndex={-1} className="bg-cavs-navy py-10 text-paper md:py-20">
    <SawdustFrieze />

    <div className="section-shell mt-10">
      <SectionLabel tone="gold" className="mb-6">03 · Proyectos</SectionLabel>
      <SectionHeader
        title="Proyectos"
        subtitle="Seis trabajos recientes construidos con React, TypeScript, Node.js, Astro y Rust."
        titleClassName="text-paper"
        subtitleClassName="text-paper/80"
      />

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
