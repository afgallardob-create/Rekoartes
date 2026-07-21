import { useMemo, useState } from "react";
import { Package, Plus, Search } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { ProductCard } from "../components/ProductCard";
import { ProductFormModal } from "../components/ProductFormModal";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { EmptyState } from "../components/EmptyState";
import { getStockStatus, type Product } from "../types";

type StockFilter = "all" | "in" | "low" | "out";

export function Products() {
  const { products, categories, deleteProduct } = useStore();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");

  const [formState, setFormState] = useState<{ open: boolean; product?: Product }>({ open: false });
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.categoryId !== categoryFilter) return false;
      if (stockFilter !== "all" && getStockStatus(p) !== stockFilter) return false;
      if (query) {
        const haystack = `${p.name} ${p.sku} ${p.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [products, search, categoryFilter, stockFilter]);

  const hasAnyProducts = products.length > 0;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Productos</h1>
          <p className="mt-1 text-sm text-neutral-500">Gestiona tu catálogo de ilustraciones y su inventario.</p>
        </div>
        <button
          onClick={() => setFormState({ open: true })}
          className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
        >
          <Plus size={16} />
          Nuevo producto
        </button>
      </div>

      {hasAnyProducts && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, SKU o descripción…"
              className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
          >
            <option value="all">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as StockFilter)}
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
          >
            <option value="all">Todo el stock</option>
            <option value="in">En stock</option>
            <option value="low">Stock bajo</option>
            <option value="out">Agotado</option>
          </select>
        </div>
      )}

      <div className="mt-6">
        {!hasAnyProducts ? (
          <EmptyState
            icon={<Package size={22} strokeWidth={1.5} />}
            title="Aún no tienes productos"
            description="Crea tu primer producto para empezar a administrar tu catálogo de ilustraciones y su stock."
            action={
              <button
                onClick={() => setFormState({ open: true })}
                className="rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
              >
                Crear producto
              </button>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<Search size={22} strokeWidth={1.5} />}
            title="Sin resultados"
            description="Ningún producto coincide con los filtros aplicados."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => setFormState({ open: true, product })}
                onDelete={() => setPendingDelete(product)}
              />
            ))}
          </div>
        )}
      </div>

      {formState.open && (
        <ProductFormModal product={formState.product} onClose={() => setFormState({ open: false })} />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Eliminar producto"
          message={`¿Seguro que quieres eliminar "${pendingDelete.name}"? Esta acción no se puede deshacer.`}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            deleteProduct(pendingDelete.id);
            setPendingDelete(null);
          }}
        />
      )}
    </div>
  );
}
