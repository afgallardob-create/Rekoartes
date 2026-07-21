# RekoArt CRM

CRM minimalista para administrar el catálogo de productos de ilustración de RekoArt: categorías, stock/cantidades disponibles e imágenes con previsualización.

## Funcionalidades

- **Panel**: estadísticas generales (productos, unidades en stock, categorías, alertas de stock bajo/agotado) y accesos rápidos.
- **Productos**: alta, edición y eliminación de productos con nombre, categoría, SKU, precio, cantidad en stock, stock mínimo de alerta, descripción e imágenes (múltiples, con arrastrar y soltar, previsualización y selección de portada).
- **Categorías**: alta, edición y eliminación de categorías, con conteo de productos asociados.
- Búsqueda y filtros por categoría y estado de stock (en stock / stock bajo / agotado).
- Diseño minimalista en blanco y negro, con el logo de RekoArt como imagen corporativa.
- Datos persistidos en el navegador (localStorage) — no requiere backend.

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Stack

Vite · React · TypeScript · Tailwind CSS · React Router · lucide-react
