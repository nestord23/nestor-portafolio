import { useCallback, useEffect, useRef, useState } from "react";

export const SECTION_IDS = [
  "inicio",
  "sobre-mi",
  "proyectos",
  "experiencia",
  "contacto",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const SECTION_LABELS: Record<SectionId, string> = {
  inicio: "Inicio",
  "sobre-mi": "Sobre mí",
  proyectos: "Proyectos",
  experiencia: "Experiencia",
  contacto: "Contacto",
};

// Altura real del header: incluye el borde y el inset seguro, a diferencia de un valor fijo.
const topOffset = () => document.getElementById("site-header")?.offsetHeight ?? 0;
const SPY_LOCK_MS = 1000;

const readActiveSection = (): SectionId => {
  const probe = window.scrollY + topOffset() + 24;
  let current: SectionId = "inicio";

  for (const id of SECTION_IDS) {
    const element = document.getElementById(id);
    if (!element) continue;
    const top = element.getBoundingClientRect().top + window.scrollY;
    if (probe >= top) current = id;
  }

  return current;
};

export const useActiveSection = () => {
  const [active, setActive] = useState<SectionId>("inicio");
  const locked = useRef(false);
  const lockTimer = useRef<number | null>(null);

  useEffect(() => {
    let frame: number | null = null;

    const update = () => {
      frame = null;
      if (locked.current) return;
      setActive(readActiveSection());
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    const onHashChange = () => {
      const raw = decodeURIComponent(window.location.hash.slice(1));
      if (!SECTION_IDS.includes(raw as SectionId)) return;
      const element = document.getElementById(raw);
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - topOffset(), behavior: "auto" });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    update();
    onHashChange();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(
    () => () => {
      if (lockTimer.current !== null) window.clearTimeout(lockTimer.current);
    },
    [],
  );

  const goTo = useCallback((id: SectionId) => {
    const element = document.getElementById(id);
    if (!element) return;

    setActive(id);
    locked.current = true;

    const top = element.getBoundingClientRect().top + window.scrollY;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: top - topOffset(),
      behavior: reducedMotion ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", `#${id}`);

    if (lockTimer.current !== null) window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      locked.current = false;
      setActive(readActiveSection());
    }, SPY_LOCK_MS);
  }, []);

  return { active, goTo };
};
