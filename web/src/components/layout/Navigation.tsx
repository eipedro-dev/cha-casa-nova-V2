import { NavLink } from "react-router-dom";
import { Gift, House, MapPin } from "lucide-react";
import { event } from "../../lib/event";

interface PublicNavigationProps {
  mapsUrl?: string;
  className?: string;
}

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-col items-center gap-1 transition-colors hover:text-brand ${isActive ? "text-brand" : "text-ink"}`;

export const PublicNavigation = ({
  mapsUrl = event.mapsUrl,
  className = "mt-6 border-t border-line py-3",
}: PublicNavigationProps) => (
  <nav aria-label="Navegação principal" className={className}>
    <div className="flex items-center justify-between px-8">
      <NavLink to="/" end className={itemClass}>
        <House aria-hidden />
        <span className="text-sm">Início</span>
      </NavLink>

      <span className="h-8 w-px bg-[#d8cbd1]" aria-hidden />

      <NavLink to="/presentes" className={itemClass}>
        <Gift aria-hidden />
        <span className="text-sm">Presentes</span>
      </NavLink>

      <span className="h-8 w-px bg-[#d8cbd1]" aria-hidden />

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-ink transition-colors hover:text-brand"
      >
        <MapPin aria-hidden />
        <span className="text-sm">Como chegar</span>
      </a>
    </div>
  </nav>
);
