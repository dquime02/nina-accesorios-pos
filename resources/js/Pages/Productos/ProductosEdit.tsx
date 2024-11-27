import Container from "@/Components/Container/Container";
import SelectCategoriasProductos from "@/Components/Form/SelectCategoriasProducto";
import SelectEstatusProducto from "@/Components/Form/SelectEstatusProducto";
import SelectProveedores from "@/Components/Form/SelectProveedores";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { Producto } from "@/types/productos";
import { usePage } from "@inertiajs/react";

function ProductosEdit() {
  const { producto } = usePage<{ producto: Producto }>().props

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
