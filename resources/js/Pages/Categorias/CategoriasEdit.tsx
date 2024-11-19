import { useEffect, useState } from "react";
import { router, useForm, usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { CategoriaProducto, CategoriasLista } from "@/types/productos";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import SelectInput from "@/Components/Form/SelectInput";
import LoadingButton from "@/Components/Button/LoadingButton";
import Container from "@/Components/Container/Container";
import TrashedMessage from "@/Components/Messages/TrashedMessage";
import DeleteButton from "@/Components/Button/DeleteButton";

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

  function destroy() {
    if (confirm('¿Está seguro que desea elmininar este usuario?')) {
      router.delete(route('categorias.destroy', categoria.id));
    }
  }

  function restore() {
    if (confirm('¿Está seguro que desea restaurar este usuario?')) {
      router.put(route('categorias.restore', categoria.id));
    }
  }

  useEffect(() => {
    const seleccionado = categorias_productos.find(categoria => categoria.id == data.categoria_padre_id)
    if (data.categoria_padre_id && seleccionado?.nombre_completo) {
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

      {categoria.deleted_at && (
        <TrashedMessage
          message="Este usuario ha sido eliminado."
          onRestore={restore}
        />
      )}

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

          <div className="flex items-center px-8 py-4 bg-gray-100 border-t border-gray-200">
            {!categoria.deleted_at && (
                <DeleteButton onDelete={destroy}>Eliminar usuario</DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Actualizar categoría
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
