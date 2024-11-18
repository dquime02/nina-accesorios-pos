import { useForm, usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { CategoriasLista } from "@/types/productos";
import PageTitle from "@/Components/Title/PageTitle";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";

function CategoriasCreate() {
  const { categorias_productos } = usePage<{ categorias_productos: CategoriasLista }>().props
  const { data, post } = useForm({})

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('categorias.store'));
  }

  return (
    <div>
      <PageTitleRouter
        url={route('categorias')}
        titulo_url="Categorías"
        titulo="Crear"
      />
    </div>
  )
}

CategoriasCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Categoría" children={page} />
);

export default CategoriasCreate;
