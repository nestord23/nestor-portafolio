import { useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import {
  SECTION_IDS,
  SECTION_LABELS,
  type SectionId,
} from "../../lib/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  onClose: () => void;
}

const MobileMenu = ({
  isOpen,
  active,
  onNavigate,
  onClose,
}: MobileMenuProps) => {
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            className="fixed inset-0 z-60 bg-[rgba(20,17,15,0.6)] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <m.aside
            className="fixed bottom-0 right-0 top-0 z-61 flex w-70 max-w-full flex-col border-l-4 border-ink bg-paper md:hidden"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.22 }}
            aria-label="Menú móvil"
          >
            <div className="flex justify-end border-b-4 border-ink p-4">
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar menú"
                className="flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-cavs-gold text-ink shadow-brutal-sm"
              >
                <X size={22} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-5">
              {SECTION_IDS.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onNavigate(id);
                    onClose();
                  }}
                  aria-current={active === id ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between gap-3 border-[3px] border-ink px-4 py-3 text-left label-sm shadow-brutal-sm ${
                    active === id
                      ? "bg-cavs-gold text-ink"
                      : "bg-paper text-ink"
                  }`}
                >
                  {SECTION_LABELS[id]}
                  <span className="font-anton text-base">0{index + 1}</span>
                </button>
              ))}
            </nav>
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
