const MARQUEE_TEXT =
  "FULL STACK DEVELOPER ◆ REACT · TYPESCRIPT ◆ NODE.JS · RUST ◆ GUATEMALA ◆ ";

export const Marquee = () => (
  <div className="marquee relative z-10" aria-hidden="true">
    <div className="marquee-track">
      <span>{MARQUEE_TEXT.repeat(2)}</span>
      <span>{MARQUEE_TEXT.repeat(2)}</span>
    </div>
  </div>
);
