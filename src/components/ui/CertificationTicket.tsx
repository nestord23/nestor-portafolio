import { m } from "framer-motion";
import { riseInStaggered, VIEWPORT_ONCE } from "../../lib/animations";

interface CertificationTicketProps {
  title: string;
  description: string;
  index: number;
}

export const CertificationTicket = ({
  title,
  description,
  index,
}: CertificationTicketProps) => (
  <m.article
    variants={riseInStaggered(index)}
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT_ONCE}
    className="ticket-notches brutal-card flex h-full flex-col items-center bg-paper p-5 text-center text-ink"
  >
    <span className="stamp mb-4 flex h-6 w-6 items-center justify-center border-2 border-ink bg-lakers-gold" />
    <h4 className="title-md uppercase leading-tight">{title}</h4>
    <div className="my-4 w-full border-t-2 border-dashed border-ink" />
    <p className="body-sm text-ink-muted">{description}</p>
  </m.article>
);
