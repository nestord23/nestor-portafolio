import { lazy, Suspense } from "react";
import type { MouseEvent } from "react";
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

const handleCtaClick =
  (onNavigate: (id: SectionId) => void, id: SectionId) =>
  (event: MouseEvent<HTMLElement>) => {
    // Los clics con modificador conservan el comportamiento nativo del enlace.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(id);
    document.getElementById(id)?.focus({ preventScroll: true });
  };

const Hero = ({ onNavigate }: HeroProps) => (
  <section
    id="inicio"
    className="relative flex min-h-[calc(100dvh-68px)] items-center overflow-hidden bg-paper py-4 md:min-h-[calc(100dvh-84px)] md:py-10"
  >
    {/* Fondo de cancha: ancho completo y solo visible desde md (≥768px). */}
    <CourtLines className="text-ink hidden md:block" />

    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-16 right-0 font-anton text-[170px] leading-none text-cavs-wine opacity-15 md:-bottom-24 md:text-[300px]"
    >
      23
    </span>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-6 left-0 opacity-25 md:bottom-0"
    >
      <LionMark
        size={96}
        primary="#860038"
        accent="#FDBB30"
        className="md:hidden"
      />
      <LionMark
        size={224}
        primary="#860038"
        accent="#FDBB30"
        className="hidden md:block"
      />
    </div>

    <div className="section-shell relative z-10 grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-8">
      <m.div
        variants={riseIn}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="md:col-span-7"
      >
        <div className="mb-3 flex flex-wrap items-center gap-3 md:mb-6 md:gap-4">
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
              transition={{
                duration: 0.28,
                delay: 0.15 + index * 0.04,
                ease: EASE_OUT,
              }}
              className="mr-4 inline-block"
            >
              {word}
            </m.span>
          ))}
        </h1>

        <p className="body-sm mt-1 font-bold uppercase text-cavs-wine md:title-lg md:mt-4">
          Desarrollador Full Stack · Guatemala
        </p>

        <div className="mt-3 flex flex-wrap gap-2 md:mt-6 md:gap-3">
          {TECH_STACK.map((tech) => (
            <Chip key={tech} tone="gold">
              {tech}
            </Chip>
          ))}
        </div>

        <p className="body-sm mt-3 max-w-2xl text-ink-muted md:body-lg md:mt-6">
          Construyo aplicaciones web completas, desde interfaces responsivas
          hasta APIs REST, con foco en código claro y buena experiencia de
          usuario.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mt-8 md:gap-4">
          <BrutalButton
            tone="wine"
            href="#proyectos"
            onClick={handleCtaClick(onNavigate, "proyectos")}
            className="px-3 py-3 md:px-7 md:py-3.5"
          >
            Ver proyectos
            <ArrowDown size={18} strokeWidth={2.5} aria-hidden="true" />
          </BrutalButton>
          <BrutalButton
            tone="gold"
            href="#contacto"
            onClick={handleCtaClick(onNavigate, "contacto")}
            className="px-3 py-3 md:px-7 md:py-3.5"
          >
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
        <div className="relative mx-auto max-w-70 -rotate-1 border-4 border-ink bg-cavs-gold p-2 shadow-[6px_6px_0px_#860038] md:max-w-none md:-rotate-2 md:p-3">
          <img
            src={`${import.meta.env.BASE_URL}nestor_profile.jpg`}
            alt="Néstor Montenegro, desarrollador Full Stack"
            loading="eager"
            fetchPriority="high"
            className="hero-photo w-full object-cover"
          />
          <div className="stamp absolute -top-5 right-2 flex h-14 w-14 flex-col items-center justify-center border-[3px] border-ink bg-cavs-navy px-1 text-center text-paper md:-right-6 md:-top-8 md:h-24 md:w-24 md:border-4 md:px-2">
            <LionMark
              size={16}
              primary="#F5EFE0"
              accent="#FDBB30"
              className="md:hidden"
            />
            <LionMark
              size={26}
              primary="#F5EFE0"
              accent="#FDBB30"
              className="hidden md:block"
            />
            <span className="label-sm mt-1 text-[10px] leading-tight md:text-xs">
              Código claro
            </span>
          </div>
        </div>

        <div className="mt-4 border-4 border-ink bg-cavs-navy p-2 md:mt-8">
          <Suspense
            fallback={
              <div className="hero-scene flex items-center justify-center">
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
