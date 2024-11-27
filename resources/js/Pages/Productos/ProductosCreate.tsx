import { useForm, usePage } from "@inertiajs/react";

import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import Container from "@/Components/Container/Container";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import LoadingButton from "@/Components/Button/LoadingButton";
import { CategoriasLista, EstatusProductoLista, ProductoForm } from "@/types/productos";
import { ProveedoresLista } from "@/types/proveedores";
import SelectInput from "@/Components/Form/SelectInput";

function ProductosCreate() {
  const {
    estatus_productos,
    categorias_productos,
    proveedores
  } = usePage<{
    estatus_productos: EstatusProductoLista[]
    categorias_productos: CategoriasLista[]
    proveedores: ProveedoresLista[]
  }>().props
  const opcionesEstatus = estatus_productos.map(estatus => ({ value: estatus.id, label: estatus.nombre }))
  const opcionesCategorias = categorias_productos.map(categoria => ({ value: categoria.id, label: categoria.nombre_completo }))
  const opcionesProveedores = proveedores.map(proveedor => ({ value: proveedor.id, label: proveedor.nombre }))

  const { data, setData, errors, post, processing } = useForm<ProductoForm>({
    nombre: '',
    costo: '',
    precio: '',
    descripcion: '',
    stock: 0,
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

            <div className="grid gap-8 grid-cols-2">
              <FieldGroup
                label="Costo"
                name="costo"
                error={errors.costo}
              >
                <TextInput
                  name="costo"
                  error={errors.costo}
                  value={data.costo}
                  onChange={e => setData('costo', e.target.value)}
                  type="number"
                />
              </FieldGroup>

              <FieldGroup
                label="Precio"
                name="precio"
                error={errors.precio}
              >
                <TextInput
                  name="precio"
                  error={errors.precio}
                  value={data.precio}
                  onChange={e => setData('precio', e.target.value)}
                  type="number"
                />
              </FieldGroup>
            </div>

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

            <FieldGroup
              label="Stock"
              name="stock"
              error={errors.stock}
            >
              <TextInput
                name="stock"
                error={errors.stock}
                value={data.stock}
                onChange={e => setData('stock', e.target.value)}
                type="number"
              />
            </FieldGroup>

            <FieldGroup
              label="SKU"
              name="sku"
              error={errors.sku}
            >
              <TextInput
                name="sku"
                error={errors.sku}
                value={data.sku}
                onChange={e => setData('sku', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Categoría"
              name="categoria"
              error={errors.categoria_id}
            >
              <SelectInput
                name="categoria"
                error={errors.categoria_id}
                value={data.categoria_id}
                onChange={e => setData('categoria_id', e.target.value)}
                options={[
                  { value: '', label: '--' },
                  ...opcionesCategorias
                ]}
              />
            </FieldGroup>

            <FieldGroup
              label="Estatus"
              name="estatus"
              error={errors.estatus_id}
            >
              <SelectInput
                name="estatus"
                error={errors.estatus_id}
                value={data.estatus_id}
                onChange={e => setData('estatus_id', e.target.value)}
                options={[
                  { value: '', label: '--' },
                  ...opcionesEstatus
                ]}
              />
            </FieldGroup>

            <FieldGroup
              label="Proveedor"
              name="proveedor"
              error={errors.proveedor_id}
            >
              <SelectInput
                name="proveedor"
                error={errors.proveedor_id}
                value={data.proveedor_id}
                onChange={e => setData('proveedor_id', e.target.value)}
                options={[
                  { value: '', label: '--' },
                  ...opcionesProveedores
                ]}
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
