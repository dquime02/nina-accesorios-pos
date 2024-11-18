import { usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { CategoriaProducto, CategoriasLista } from "@/types/productos";

function CategoriasEdit() {
  const { categoria, categorias_productos } = usePage<{ categoria: CategoriaProducto, categorias_productos: CategoriasLista }>().props

  console.log(categoria)
  console.log(categorias_productos)

  return (
    <div>Hola mundo</div>
  )
}

CategoriasEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Categoría" children={page} />
);

export default CategoriasEdit;
