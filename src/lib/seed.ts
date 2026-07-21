import { createId } from "./id";
import type { Category } from "../types";

export function seedCategories(): Category[] {
  const names = ["Ilustración digital", "Retratos", "Personajes", "Merchandising"];
  return names.map((name) => ({ id: createId(), name, createdAt: Date.now() }));
}
