import { getStockStatus, type Product } from "../types";

const LABELS: Record<string, string> = {
  out: "Agotado",
  low: "Stock bajo",
  in: "En stock",
};

export function StockBadge({ product }: { product: Pick<Product, "quantity" | "minStock"> }) {
  const status = getStockStatus(product);
  const styles =
    status === "out"
      ? "bg-neutral-900 text-white"
      : status === "low"
        ? "border border-neutral-900 text-neutral-900"
        : "bg-neutral-100 text-neutral-600";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>
      {status === "low" && <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />}
      {LABELS[status]}
    </span>
  );
}
