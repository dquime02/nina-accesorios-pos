import { router, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

import Container from "@/Components/Container/Container";
import SelectCategoriasProductos from "@/Components/Form/SelectCategoriasProducto";
import SelectEstatusProducto from "@/Components/Form/SelectEstatusProducto";
import SelectProveedores from "@/Components/Form/SelectProveedores";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { Producto, ProductoForm } from "@/types/productos";
import LoadingButton from "@/Components/Button/LoadingButton";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import DeleteButton from "@/Components/Button/DeleteButton";
import FileInput from "@/Components/Form/FileInput";
import { urlImagen } from "@/utils";

function ProductosEdit() {
  const { producto } = usePage<{ producto: Producto }>().props
  console.log(producto)

  const { data, setData, errors, post, processing } = useForm<ProductoForm>({
    nombre: producto.nombre || '',
    costo: producto.costo || '',
    precio: producto.precio || '',
    descripcion: producto.descripcion || '',
    stock: producto.stock || 0,
    sku: producto.sku || '',
    foto_file: '',
    estatus_id: producto.estatus.id || '',
    categoria_id: producto.categoria.id || '',
    proveedor_id: producto.proveedor?.id || '',

    _method: 'put'
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('productos.update', producto.id));
  }

  function destroy() {
    if (confirm('¿Está seguro que desea elmininar este producto?')) {
      router.delete(route('productos.destroy', producto.id));
    }
  }

  useEffect(()=> {
    const precio = Math.round(parseFloat(data.costo.toString()))
    setData('precio', precio * 2)
  }, [data.costo])

  return (
    <main>
      <PageTitleRouter
        url={route('productos')}
        titulo_url="Productos"
        titulo={producto.nombre}
      />

      <Container>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="grid gap-8 p-8 lg:grid-cols-1">
            {producto.foto && (
              <Zoom>
                <img className="block w-60 h-60 rounded" src={urlImagen(producto.foto)} />
              </Zoom>
            )}

            <FieldGroup
              label="Foto producto"
              name="foto_file"
              error={errors.foto_file}
            >
              <FileInput
                name="foto_file"
                accept="image/*"
                error={errors.foto_file}
                value={data.foto_file}
                onChange={photo => {
                  setData('foto_file', photo as unknown as string);
                }}
              />
            </FieldGroup>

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
              <SelectCategoriasProductos
                name="categoria"
                error={errors.categoria_id}
                value={data.categoria_id}
                onChange={e => setData('categoria_id', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Estatus"
              name="estatus"
              error={errors.estatus_id}
            >
              <SelectEstatusProducto
                name="estatus"
                error={errors.estatus_id}
                value={data.estatus_id}
                onChange={e => setData('estatus_id', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Proveedor"
              name="proveedor"
              error={errors.proveedor_id}
            >
              <SelectProveedores
                name="proveedor"
                error={errors.proveedor_id}
                value={data.proveedor_id}
                onChange={e => setData('proveedor_id', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            {!producto.deleted_at && (
                <DeleteButton onDelete={destroy}>Eliminar producto</DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Editar producto
            </LoadingButton>
          </div>
        </form>
      </Container>
    </main>
  )
}

ProductosEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Producto" children={page} />
);

export default ProductosEdit
