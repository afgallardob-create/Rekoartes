import { NavLink } from "react-router-dom";
import { LayoutGrid, Package, Tags } from "lucide-react";
import logo from "../assets/logo.png";

const links = [
  { to: "/", label: "Panel", icon: LayoutGrid, end: true },
  { to: "/products", label: "Productos", icon: Package, end: false },
  { to: "/categories", label: "Categorías", icon: Tags, end: false },
];

export function Sidebar() {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-neutral-200 bg-white">
      <div className="flex items-center gap-3 px-6 py-6">
        <img src={logo} alt="RekoArt" className="h-10 w-auto" />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              }`
            }
          >
            <Icon size={18} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-neutral-100 px-6 py-4">
        <p className="text-xs text-neutral-400">CRM de ilustraciones</p>
        <p className="text-xs text-neutral-400">© {new Date().getFullYear()} RekoArt</p>
      </div>
    </aside>
  );
}
