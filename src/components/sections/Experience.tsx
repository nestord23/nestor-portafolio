import { lazy, Suspense } from "react";
import { m } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { SectionHeader } from "../ui/SectionHeader";
import { CertificationTicket } from "../ui/CertificationTicket";
import { riseIn, riseInStaggered, VIEWPORT_ONCE } from "../../lib/animations";

const ShotTrajectoryCanvas = lazy(() => import("../effects/ShotTrajectoryCanvas"));

const EXPERIENCES = [
  {
    title: "Desarrollador Frontend",
    company: "Cz-Labs",
    period: "feb 2025 — jun 2025",
    duties: [
      "Desarrollo y mantenimiento de aplicaciones web con React, JavaScript, HTML5 y CSS3.",
      "Integración y consumo de APIs REST para conectar el frontend con servicios backend.",
      "Componentes reutilizables, optimización de rendimiento y control de versiones con Git.",
      "Trabajo colaborativo bajo metodología Scrum en equipos multidisciplinarios.",
    ],
  },
  {
    title: "Cobrador Investigador",
    company: "Recaudadora y Calificadora de Créditos",
    period: "sep 2019 — feb 2025",
    duties: [
      "Administración y análisis de bases de datos SQL para generación de reportes.",
      "Automatización de procesos internos y documentación técnica de los flujos implementados.",
      "Soporte operativo en la gestión de carteras de clientes.",
    ],
  },
];

const CERTIFICATIONS = [
  { title: "JavaScript de Cero a Experto", description: "Formación completa en JavaScript moderno" },
  { title: "Node.js - Creando APIs", description: "Desarrollo de APIs REST con Node.js" },
  { title: "React de Cero a Experto", description: "Especialización en React y su ecosistema" },
  { title: "Power BI desde Cero", description: "Análisis y visualización de datos" },
  { title: "Tailwind CSS con Ejemplos Reales", description: "Diseño de interfaces con Tailwind CSS" },
];

const Experience = () => (
  <section id="experiencia" className="bg-lakers-purple py-10 text-paper md:py-20">
    <div className="section-shell">
      <SectionLabel tone="gold" className="mb-6">04 · Experiencia</SectionLabel>
      <SectionHeader
        title="Experiencia"
        titleClassName="text-paper"
        subtitleClassName="text-paper/80"
      />

      <div className="mb-12 border-4 border-ink bg-lakers-purple p-2">
        <Suspense
          fallback={
            <div className="flex h-24 items-center justify-center md:h-36">
              <span className="font-anton text-xl text-lakers-gold">23</span>
            </div>
          }
        >
          <ShotTrajectoryCanvas />
        </Suspense>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {EXPERIENCES.map((entry, index) => (
          <m.article
            key={entry.company}
            variants={riseInStaggered(index)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="brutal-card flex flex-col p-6 text-ink"
          >
            <span className="label-sm inline-block w-fit border-2 border-ink bg-lakers-gold px-2 py-1 tabular">
              {entry.period}
            </span>
            <h3 className="headline-md mt-4">{entry.title}</h3>
            <p className="mt-1 title-md text-lakers-purple">{entry.company}</p>
            <ul className="mt-5 space-y-2 border-t-[3px] border-ink pt-5">
              {entry.duties.map((duty) => (
                <li key={duty} className="body-sm flex gap-2 text-ink-muted">
                  <span aria-hidden="true" className="text-lakers-purple">■</span>
                  {duty}
                </li>
              ))}
            </ul>
          </m.article>
        ))}
      </div>

      <div className="mt-16">
        <m.h3
          variants={riseIn}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="headline-lg mb-8 text-lakers-gold"
        >
          Certificaciones
        </m.h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CERTIFICATIONS.map((cert, index) => (
            <CertificationTicket
              key={cert.title}
              title={cert.title}
              description={cert.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
