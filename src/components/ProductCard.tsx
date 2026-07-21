import { ImageOff, Pencil, Trash2 } from "lucide-react";
import type { Product } from "../types";
import { StockBadge } from "./StockBadge";
import { formatPrice } from "../lib/format";
import { useStore } from "../context/StoreContext";

interface ProductCardProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const { categories } = useStore();
  const category = categories.find((c) => c.id === product.categoryId);
  const cover = product.images[0];

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-md">
      <div className="relative aspect-[4/3] bg-neutral-100">
        {cover ? (
          <img src={cover} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-300">
            <ImageOff size={28} strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute right-2 top-2 flex gap-1.5 opacity-0 transition group-hover:opacity-100">
          <button
            onClick={onEdit}
            className="rounded-full bg-white/95 p-2 text-neutral-700 shadow-sm hover:bg-white hover:text-neutral-900"
            aria-label="Editar"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={onDelete}
            className="rounded-full bg-white/95 p-2 text-neutral-700 shadow-sm hover:bg-white hover:text-neutral-900"
            aria-label="Eliminar"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-neutral-900">{product.name}</h3>
          <StockBadge product={product} />
        </div>

        {category && <p className="text-xs uppercase tracking-wide text-neutral-400">{category.name}</p>}

        {product.description && <p className="line-clamp-2 text-xs text-neutral-500">{product.description}</p>}

        <div className="mt-auto flex items-center justify-between pt-2 text-sm">
          <span className="font-semibold text-neutral-900">{formatPrice(product.price)}</span>
          <span className="text-xs text-neutral-500">{product.quantity} und.</span>
        </div>
      </div>
    </div>
  );
}
