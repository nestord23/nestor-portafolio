import { m } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { LionMark, RosaryPendant, SaintMedal } from "../brand/Ornaments";
import { ContactInfoItem } from "../ui/ContactInfoItem";
import { SectionLabel } from "../ui/SectionLabel";
import { riseIn, VIEWPORT_ONCE } from "../../lib/animations";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  PHONE,
  toMailLink,
  toTelLink,
} from "../../lib/siteConfig";

const CONTACT_INFO = [
  { icon: Phone, label: "Teléfono", value: PHONE, link: toTelLink(PHONE) },
  { icon: Mail, label: "Correo", value: EMAIL, link: toMailLink(EMAIL) },
  { icon: MapPin, label: "Ubicación", value: LOCATION, link: null },
];

const SOCIAL = [
  { label: "IN", name: "LinkedIn", url: LINKEDIN_URL },
  { label: "GH", name: "GitHub", url: GITHUB_URL },
];

const SERVICES = [
  "Desarrollo Full Stack",
  "APIs REST",
  "Componentes reutilizables",
  "Diseño responsivo",
];

const Contact = () => (
  <section id="contacto" tabIndex={-1} className="bg-sixers-blue py-10 text-white md:py-20">
    <div className="section-shell">
      <SectionLabel tone="white" className="mb-6">05 · Contacto</SectionLabel>

      <m.div
        variants={riseIn}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <h2 className="display-lg text-white">¿Hablámos?</h2>
          <p className="body-lg mt-3 max-w-xl text-white/90">
            Abierto a oportunidades en desarrollo web. Si buscas alguien con criterio, código
            claro y orientación a resultados, escribeme.
          </p>

          <div className="mt-10 space-y-5">
            {CONTACT_INFO.map((item) => (
              <ContactInfoItem key={item.label} {...item} />
            ))}
          </div>

          <div className="mt-10 flex gap-4">
            {SOCIAL.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-white font-anton text-lg text-ink shadow-brutal-sm transition-transform duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] md:h-14 md:w-14"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="brutal-card relative h-full bg-paper p-6 text-ink md:p-8">
            <div aria-hidden="true" className="absolute -right-2 -top-2 opacity-20">
              <SaintMedal size={48} />
            </div>
            <span className="label-sm inline-block border-2 border-ink bg-cavs-gold px-2 py-1">
              Servicios
            </span>
            <h3 className="headline-md mt-5">Lo que puedo hacer</h3>
            <ul className="mt-6 space-y-4">
              {SERVICES.map((service) => (
                <li key={service} className="body-md flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-3 w-3 flex-none bg-sixers-red" />
                  {service}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-end justify-between border-t-[3px] border-ink pt-6">
              <p className="label-sm max-w-[180px] leading-tight">
                Néstor Montenegro · Guatemala
              </p>
              <div className="flex items-end gap-3">
                <LionMark size={40} primary="#006BB6" accent="#ED174C" />
                <RosaryPendant size={56} />
              </div>
            </div>
          </div>
        </div>
      </m.div>
    </div>
  </section>
);

export default Contact;
