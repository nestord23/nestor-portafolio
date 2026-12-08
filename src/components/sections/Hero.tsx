import { lazy, Suspense } from "react";
import { m } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CourtLines, LionMark } from "../brand/Ornaments";
import { BrutalButton } from "../ui/BrutalButton";
import { Chip } from "../ui/Chip";
import { SectionLabel } from "../ui/SectionLabel";
import { riseIn, EASE_OUT, VIEWPORT_ONCE } from "../../lib/animations";
import type { SectionId } from "../../lib/navigation";

const BasketballScene = lazy(() => import("../effects/BasketballScene"));

const TECH_STACK = ["React", "TypeScript", "Node.js", "Rust"];

const heroWords = ["Néstor", "Montenegro"];

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

const Hero = ({ onNavigate }: HeroProps) => (
  <section
    id="inicio"
    className="relative flex min-h-[100dvh] items-center overflow-hidden bg-paper py-10 md:py-20"
  >
    <CourtLines className="text-ink" />

    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-16 right-0 font-anton text-[170px] leading-none text-cavs-wine opacity-15 md:-bottom-24 md:text-[300px]"
    >
      23
    </span>
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 opacity-25 md:bottom-0">
      <LionMark size={128} primary="#860038" accent="#FDBB30" />
    </div>

    <div className="section-shell relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
      <m.div
        variants={riseIn}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="md:col-span-7"
      >
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <SectionLabel tone="wine">01 · Inicio</SectionLabel>
          <span className="stamp border-[3px] border-ink bg-cavs-gold px-4 py-2 label-sm text-ink shadow-brutal-sm">
            Disponible para oportunidades
          </span>
        </div>

        <h1 className="display-xl text-ink">
          {heroWords.map((word, index) => (
            <m.span
              key={word}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.15 + index * 0.04, ease: EASE_OUT }}
              className="mr-4 inline-block"
            >
              {word}
            </m.span>
          ))}
        </h1>

        <p className="title-lg mt-4 uppercase text-cavs-wine">
          Desarrollador Full Stack · Guatemala
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {TECH_STACK.map((tech) => (
            <Chip key={tech} tone="gold">
              {tech}
            </Chip>
          ))}
        </div>

        <p className="body-lg mt-6 max-w-2xl text-ink-muted">
          Construyo aplicaciones web completas, desde interfaces responsivas hasta APIs REST,
          con foco en código claro y buena experiencia de usuario.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap">
          <BrutalButton tone="wine" onClick={() => onNavigate("proyectos")}>
            Ver proyectos
            <ArrowDown size={18} strokeWidth={2.5} aria-hidden="true" />
          </BrutalButton>
          <BrutalButton tone="gold" onClick={() => onNavigate("contacto")}>
            Contactar
            <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </BrutalButton>
        </div>
      </m.div>

      <m.div
        variants={riseIn}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
        className="md:col-span-5"
      >
        <div className="relative mx-auto max-w-[320px] -rotate-1 border-4 border-ink bg-cavs-gold p-3 shadow-[6px_6px_0px_#860038] md:max-w-none md:-rotate-2">
          <img
            src={`${import.meta.env.BASE_URL}nestor_profile.jpg`}
            alt="Néstor Montenegro, desarrollador Full Stack"
            loading="eager"
            fetchPriority="high"
            className="h-56 w-full object-cover md:h-80"
          />
          <div className="stamp absolute -right-6 -top-8 flex h-20 w-20 flex-col items-center justify-center border-4 border-ink bg-cavs-navy px-2 text-center text-paper md:h-24 md:w-24">
            <LionMark size={26} primary="#F5EFE0" accent="#FDBB30" />
            <span className="label-sm mt-1 leading-tight">Código claro</span>
          </div>
        </div>

        <div className="mt-10 border-4 border-ink bg-cavs-navy p-2 md:mt-12">
          <Suspense
            fallback={
              <div className="flex h-28 items-center justify-center md:h-44">
                <span className="font-anton text-2xl text-cavs-gold">23</span>
              </div>
            }
          >
            <BasketballScene />
          </Suspense>
        </div>
      </m.div>
    </div>
  </section>
);

export default Hero;
