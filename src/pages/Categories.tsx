import { useState, type FormEvent } from "react";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { Modal } from "../components/Modal";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { EmptyState } from "../components/EmptyState";
import type { Category } from "../types";

function CategoryFormModal({ category, onClose }: { category?: Category; onClose: () => void }) {
  const { addCategory, updateCategory } = useStore();
  const [name, setName] = useState(category?.name ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }
    if (category) {
      updateCategory(category.id, name);
    } else {
      addCategory(name);
    }
    onClose();
  }

  return (
    <Modal title={category ? "Editar categoría" : "Nueva categoría"} onClose={onClose} widthClass="max-w-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">Nombre</label>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Retratos"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
          />
          {error && <p className="mt-1.5 text-sm text-neutral-600">{error}</p>}
        </div>
        <div className="flex justify-end gap-2 border-t border-neutral-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            {category ? "Guardar" : "Crear"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function Categories() {
  const { categories, deleteCategory, productCountByCategory } = useStore();
  const [formState, setFormState] = useState<{ open: boolean; category?: Category }>({ open: false });
  const [pendingDelete, setPendingDelete] = useState<Category | null>(null);
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null);

  function confirmDelete() {
    if (!pendingDelete) return;
    const result = deleteCategory(pendingDelete.id);
    setPendingDelete(null);
    if (!result.ok && result.reason) {
      setBlockedMessage(result.reason);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Categorías</h1>
          <p className="mt-1 text-sm text-neutral-500">Organiza tus ilustraciones por tipo de producto.</p>
        </div>
        <button
          onClick={() => setFormState({ open: true })}
          className="flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
        >
          <Plus size={16} />
          Nueva categoría
        </button>
      </div>

      <div className="mt-6">
        {categories.length === 0 ? (
          <EmptyState
            icon={<Tags size={22} strokeWidth={1.5} />}
            title="Aún no tienes categorías"
            description="Crea categorías para organizar tus productos de ilustración."
            action={
              <button
                onClick={() => setFormState({ open: true })}
                className="rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
              >
                Crear categoría
              </button>
            }
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-400">
                  <th className="px-5 py-3 font-medium">Nombre</th>
                  <th className="px-5 py-3 font-medium">Productos</th>
                  <th className="px-5 py-3 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b border-neutral-50 last:border-0 hover:bg-neutral-50">
                    <td className="px-5 py-3.5 font-medium text-neutral-900">{category.name}</td>
                    <td className="px-5 py-3.5 text-neutral-500">{productCountByCategory(category.id)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => setFormState({ open: true, category })}
                          className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                          aria-label="Editar"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setPendingDelete(category)}
                          className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                          aria-label="Eliminar"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formState.open && <CategoryFormModal category={formState.category} onClose={() => setFormState({ open: false })} />}

      {pendingDelete && (
        <ConfirmDialog
          title="Eliminar categoría"
          message={`¿Seguro que quieres eliminar "${pendingDelete.name}"?`}
          onCancel={() => setPendingDelete(null)}
          onConfirm={confirmDelete}
        />
      )}

      {blockedMessage && (
        <ConfirmDialog
          title="No se puede eliminar"
          message={blockedMessage}
          confirmLabel="Entendido"
          onCancel={() => setBlockedMessage(null)}
          onConfirm={() => setBlockedMessage(null)}
        />
      )}
    </div>
  );
}
