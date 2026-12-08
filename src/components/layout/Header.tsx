import { useState } from "react";
import { Menu } from "lucide-react";
import { m } from "framer-motion";
import { Rosary } from "../brand/Ornaments";
import { NavLink } from "../ui/NavLink";
import { SECTION_IDS, SECTION_LABELS, type SectionId } from "../../lib/navigation";
import MobileMenu from "./MobileMenu";

interface HeaderProps {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}

const Header = ({ active, onNavigate }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeIndex = SECTION_IDS.indexOf(active);

  return (
    <>
      <m.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-50 border-b-4 border-ink bg-paper"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav
          aria-label="Navegación principal"
          className="section-shell flex h-16 items-center justify-between gap-4 md:h-20"
        >
          <a
            href="#inicio"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("inicio");
            }}
            className="flex items-center gap-3"
            aria-label="Ir al inicio"
          >
            <span className="flex h-10 w-10 items-center justify-center border-[3px] border-ink bg-cavs-wine font-anton text-lg text-paper shadow-brutal-sm md:h-11 md:w-11">
              NM
            </span>
            <span className="title-md uppercase lg:hidden">Néstor M.</span>
            <span className="title-lg hidden uppercase lg:inline">Néstor Montenegro</span>
          </a>

          <div className="hidden items-center md:flex" aria-hidden="true">
            <Rosary count={5} size={20} activeIndex={activeIndex} activeColor="#FDBB30" />
          </div>

          <div className="hidden items-center gap-2 md:flex">
            {SECTION_IDS.map((id) => (
              <NavLink
                key={id}
                id={id}
                name={SECTION_LABELS[id]}
                isActive={active === id}
                onClick={(value) => onNavigate(value as SectionId)}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            className="flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-cavs-gold text-ink shadow-brutal-sm md:hidden"
          >
            <Menu size={22} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </nav>
      </m.header>

      <MobileMenu
        active={active}
        onNavigate={onNavigate}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
};

export default Header;
