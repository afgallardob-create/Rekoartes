import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Category, Product } from "../types";
import { createId } from "../lib/id";
import { seedCategories } from "../lib/seed";

const STORAGE_KEY = "rekoart-crm-v1";

interface StoreData {
  categories: Category[];
  products: Product[];
}

function loadInitial(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as StoreData;
  } catch {
    // ignore corrupt storage, fall back to seed
  }
  return { categories: seedCategories(), products: [] };
}

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;

interface StoreContextValue {
  categories: Category[];
  products: Product[];
  addCategory: (name: string) => Category;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => { ok: boolean; reason?: string };
  addProduct: (input: ProductInput) => Product;
  updateProduct: (id: string, input: ProductInput) => void;
  deleteProduct: (id: string) => void;
  productCountByCategory: (categoryId: string) => number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const value = useMemo<StoreContextValue>(() => {
    return {
      categories: data.categories,
      products: data.products,

      addCategory(name) {
        const category: Category = { id: createId(), name: name.trim(), createdAt: Date.now() };
        setData((d) => ({ ...d, categories: [...d.categories, category] }));
        return category;
      },

      updateCategory(id, name) {
        setData((d) => ({
          ...d,
          categories: d.categories.map((c) => (c.id === id ? { ...c, name: name.trim() } : c)),
        }));
      },

      deleteCategory(id) {
        const inUse = data.products.some((p) => p.categoryId === id);
        if (inUse) {
          return { ok: false, reason: "Esta categoría tiene productos asignados. Reasigna o elimina esos productos primero." };
        }
        setData((d) => ({ ...d, categories: d.categories.filter((c) => c.id !== id) }));
        return { ok: true };
      },

      addProduct(input) {
        const now = Date.now();
        const product: Product = { ...input, id: createId(), createdAt: now, updatedAt: now };
        setData((d) => ({ ...d, products: [product, ...d.products] }));
        return product;
      },

      updateProduct(id, input) {
        setData((d) => ({
          ...d,
          products: d.products.map((p) => (p.id === id ? { ...p, ...input, updatedAt: Date.now() } : p)),
        }));
      },

      deleteProduct(id) {
        setData((d) => ({ ...d, products: d.products.filter((p) => p.id !== id) }));
      },

      productCountByCategory(categoryId) {
        return data.products.filter((p) => p.categoryId === categoryId).length;
      },
    };
  }, [data]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
