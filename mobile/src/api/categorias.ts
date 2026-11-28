import { apiRequest } from "./client";

export function listCategoryOptions(categoria: string) {
  return apiRequest<{
    categoria: string;
    subcategorias: string[];
    presentaciones: string[];
  }>(`/categorias/${encodeURIComponent(categoria)}/opciones`);
}
