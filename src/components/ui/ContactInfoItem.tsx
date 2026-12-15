import type { LucideIcon } from "lucide-react";

interface ContactInfoItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
  link: string | null;
  labelClassName?: string;
  valueClassName?: string;
}

export const ContactInfoItem = ({
  icon: Icon,
  label,
  value,
  link,
  labelClassName = "bg-white text-ink",
  valueClassName = "text-white",
}: ContactInfoItemProps) => (
  <div className="flex items-center gap-4">
    <span className="flex h-11 w-11 flex-none items-center justify-center border-[3px] border-ink bg-white text-ink shadow-brutal-sm">
      <Icon size={20} strokeWidth={2.5} aria-hidden="true" />
    </span>
    <div>
      <span className={`label-sm inline-block border-2 border-ink px-2 py-1 ${labelClassName}`}>
        {label}
      </span>
      {link ? (
        <a
          href={link}
          className={`body-md mt-1 block underline-offset-4 hover:underline ${valueClassName}`}
        >
          {value}
        </a>
      ) : (
        <span className={`body-md mt-1 block ${valueClassName}`}>{value}</span>
      )}
    </div>
  </div>
);
