import { useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";

import Container from "@/Components/Container/Container";
import SelectCategoriasProductos from "@/Components/Form/SelectCategoriasProducto";
import SelectEstatusProducto from "@/Components/Form/SelectEstatusProducto";
import SelectProveedores from "@/Components/Form/SelectProveedores";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { Producto, ProductoForm } from "@/types/productos";

function ProductosEdit() {
  const { producto } = usePage<{ producto: Producto }>().props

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
        <SelectEstatusProducto />
        <SelectCategoriasProductos />
        <SelectProveedores />
      </Container>
    </main>
  )
}

ProductosEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Producto" children={page} />
);

export default ProductosEdit
