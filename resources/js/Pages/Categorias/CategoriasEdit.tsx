import { useEffect, useState } from "react";
import { useForm, usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { CategoriaProducto, CategoriasLista } from "@/types/productos";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import SelectInput from "@/Components/Form/SelectInput";
import LoadingButton from "@/Components/Button/LoadingButton";
import Container from "@/Components/Container/Container";

function CategoriasEdit() {
  const { categoria, categorias_productos } = usePage<{
    categoria: CategoriaProducto,
    categorias_productos: CategoriasLista[]
  }>().props
  const opciones = categorias_productos.map(categoria => ({ value: categoria.id, label: categoria.nombre_completo }))

  const { data, setData, errors, put, processing } = useForm({
    nombre: categoria.nombre,
    descripcion: categoria.descripcion || '',
    categoria_padre_id: categoria.categoria_padre_id || ''
  })
  const [nombreCompleto, setNombreCompleto] = useState<string>('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    put(route('categorias.update', categoria.id));
  }

  useEffect(() => {
    if (data.categoria_padre_id) {
      const seleccionado = categorias_productos.find(categoria => categoria.id == data.categoria_padre_id)
      setNombreCompleto(`${seleccionado?.nombre_completo} / ${data.nombre}`)
      return
    }

    setNombreCompleto(data.nombre)
  }, [data.nombre, data.categoria_padre_id])

  return (
    <div>
      <PageTitleRouter
        url={route('categorias')}
        titulo_url="Categorías"
        titulo={categoria.nombre}
      />

      <Container>
        <div className="p-8 pb-0" >
          Nombre completo de categoría: <span className="font-semibold">{nombreCompleto}</span>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 p-8 lg:grid-cols-1">
            <FieldGroup
              label="Nombre"
              name="nombre"
              error={errors.nombre}
            >
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Categoría Padre" name="padre">
              <SelectInput
                name="padre"
                value={data.categoria_padre_id}
                onChange={e => setData('categoria_padre_id', e.target.value)}
                options={[
                  { value: '', label: '--' },
                  ...opciones
                ]}
              />
            </FieldGroup>

            <FieldGroup
              label="Descripción"
              name="descripcion"
              error={errors.descripcion}
            >
              <TextInput
                name="descripcion"
                error={errors.descripcion}
                value={data.descripcion}
                onChange={e => setData('descripcion', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Editar categoría
            </LoadingButton>
          </div>
        </form>
      </Container>
    </div>
  )
}

CategoriasEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Categoría" children={page} />
);

export default CategoriasEdit;
