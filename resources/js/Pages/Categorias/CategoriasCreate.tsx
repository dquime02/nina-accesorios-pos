import MainLayout from "@/Layouts/MainLayout";
import { CategoriasLista } from "@/types/productos";
import { usePage } from "@inertiajs/react";

function CategoriasCreate() {
  const { categorias_productos } = usePage<{ categorias_productos: CategoriasLista }>().props

  return (
    <div>Hola mundo</div>
  )
}

CategoriasCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Categoría" children={page} />
);

export default CategoriasCreate;
