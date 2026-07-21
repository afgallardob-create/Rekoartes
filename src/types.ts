export interface Category {
  id: string;
  name: string;
  createdAt: number;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string | null;
  sku: string;
  description: string;
  price: number;
  quantity: number;
  minStock: number;
  images: string[];
  createdAt: number;
  updatedAt: number;
}

export type StockStatus = "out" | "low" | "in";

export function getStockStatus(product: Pick<Product, "quantity" | "minStock">): StockStatus {
  if (product.quantity <= 0) return "out";
  if (product.minStock > 0 && product.quantity <= product.minStock) return "low";
  return "in";
}
