import { Link } from "react-router-dom";
import { AlertTriangle, Boxes, Package, Tags } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { getStockStatus } from "../types";
import { formatDate, formatPrice } from "../lib/format";
import { StockBadge } from "../components/StockBadge";
import { EmptyState } from "../components/EmptyState";

export function Dashboard() {
  const { products, categories } = useStore();

  const totalUnits = products.reduce((sum, p) => sum + p.quantity, 0);
  const lowStock = products.filter((p) => getStockStatus(p) !== "in");
  const recent = [...products].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  const stats = [
    { label: "Productos", value: products.length, icon: Package },
    { label: "Unidades en stock", value: totalUnits, icon: Boxes },
    { label: "Categorías", value: categories.length, icon: Tags },
    { label: "Stock bajo / agotado", value: lowStock.length, icon: AlertTriangle },
  ];

  return (
    <div>
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Panel</h1>
        <p className="mt-1 text-sm text-neutral-500">Resumen de tu catálogo e inventario de ilustraciones.</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-neutral-400">{label}</span>
              <Icon size={16} className="text-neutral-400" strokeWidth={1.75} />
            </div>
            <p className="mt-3 text-2xl font-semibold text-neutral-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-neutral-900">Stock bajo o agotado</h2>
            <Link to="/products" className="text-xs font-medium text-neutral-500 hover:text-neutral-900">
              Ver productos →
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <EmptyState
              icon={<AlertTriangle size={20} strokeWidth={1.5} />}
              title="Todo en orden"
              description="Ningún producto está por debajo de su stock mínimo."
            />
          ) : (
            <ul className="divide-y divide-neutral-100">
              {lowStock.slice(0, 6).map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-neutral-900">{p.name}</p>
                    <p className="text-xs text-neutral-500">{p.quantity} unidades disponibles</p>
                  </div>
                  <StockBadge product={p} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-neutral-900">Productos recientes</h2>
            <Link to="/products" className="text-xs font-medium text-neutral-500 hover:text-neutral-900">
              Ver todos →
            </Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState
              icon={<Package size={20} strokeWidth={1.5} />}
              title="Sin productos todavía"
              description="Los productos que crees aparecerán aquí."
            />
          ) : (
            <ul className="divide-y divide-neutral-100">
              {recent.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3 text-sm">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                    {p.images[0] && <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-neutral-900">{p.name}</p>
                    <p className="text-xs text-neutral-500">{formatDate(p.createdAt)}</p>
                  </div>
                  <span className="text-sm font-medium text-neutral-900">{formatPrice(p.price)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
