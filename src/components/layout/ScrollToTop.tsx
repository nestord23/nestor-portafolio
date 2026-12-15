import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="scroll-to-top fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border-[3px] border-ink bg-cavs-gold text-ink shadow-brutal-sm md:h-12 md:w-12"
        >
          <ArrowUp size={22} strokeWidth={2.5} aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
