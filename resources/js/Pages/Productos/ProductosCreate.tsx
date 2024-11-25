import { useForm, usePage } from "@inertiajs/react";

import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import Container from "@/Components/Container/Container";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import LoadingButton from "@/Components/Button/LoadingButton";
import { CategoriaProductoIndex, EstatusProducto } from "@/types/productos";
import { ProveedorIndex } from "@/types/proveedores";

function ProductosCreate() {
  const {
    estatus_productos,
    categorias_productos,
    proveedores
  } = usePage<{
    estatus_productos: EstatusProducto[]
    categorias_productos: CategoriaProductoIndex[]
    proveedores: ProveedorIndex[]
  }>().props
  console.log(estatus_productos)
  const opcionesEstatus = estatus_productos.map(estatus => ({ value: estatus.id, label: estatus.nombre }))

  const { data, setData, errors, post, processing } = useForm({
    nombre: '',
    costo: '',
    precio: '',
    stock: '',
    descripcion: '',
    sku: '',
    estatus_id: '',
    categoria_id: '',
    proveedor_id: '',
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('productos.store'));
  }

  return (
    <main>
      <PageTitleRouter
        url={route('productos')}
        titulo_url="Productos"
        titulo="Crear"
      />

      <Container>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 p-8 lg:grid-cols-1">
            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Crear producto
            </LoadingButton>
          </div>
        </form>
      </Container>
    </main>
  )
}

ProductosCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Producto" children={page} />
);

export default ProductosCreate
