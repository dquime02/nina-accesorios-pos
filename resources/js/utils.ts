import { CategoriaProducto } from "./types";

export function fileSize(size: number) {
  const i = Math.floor(Math.log(size) / Math.log(1024));
  return (
    Number((size / Math.pow(1024, i)).toFixed(2)) +
    ' ' +
    ['B', 'kB', 'MB', 'GB', 'TB'][i]
  );
}

export const isActiveMenu = (link: string): boolean => route().current(link + '*');
export const isActiveLink = (link: string): boolean => route().current(link);

export function mostrarNombreCategoria(categoria: CategoriaProducto): string {
  if (categoria.categoria_producto_padre) {
    return `${mostrarNombreCategoria(categoria.categoria_producto_padre)} / ${categoria.nombre}`;
  }

  return categoria.nombre;
}
