import { GeometricSymbols, LionMark, SaintMedal } from "../brand/Ornaments";

const Footer = () => (
  <footer className="relative z-10 border-t-4 border-ink bg-paper py-6 text-ink md:py-8">
    <div className="section-shell flex flex-col items-center justify-between gap-5 md:flex-row">
      <p className="label-sm text-center md:text-left">
        © 2026 Néstor Montenegro · Desarrollador Full Stack · Guatemala
      </p>
      <div className="flex items-center gap-4" aria-hidden="true">
        <GeometricSymbols size={28} className="[&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-7 md:[&>svg]:w-7" />
        <LionMark size={28} primary="#860038" accent="#FDBB30" />
        <SaintMedal size={28} />
      </div>
    </div>
  </footer>
);

export default Footer;
