interface NavLinkProps {
  id: string;
  name: string;
  isActive: boolean;
  onClick: (id: string) => void;
  className?: string;
}

export const NavLink = ({ id, name, isActive, onClick, className = "" }: NavLinkProps) => (
  <a
    href={`#${id}`}
    onClick={(event) => {
      event.preventDefault();
      onClick(id);
    }}
    aria-current={isActive ? "page" : undefined}
    className={`label-sm inline-flex items-center border-[3px] border-ink px-4 py-2 transition-all duration-200 ${
      isActive
        ? "bg-cavs-gold text-ink shadow-brutal-sm"
        : "bg-paper text-ink hover:bg-paper-muted"
    } ${className}`}
  >
    {name}
  </a>
);
