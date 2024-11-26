import Container from "@/Components/Container/Container";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { CategoriasLista, EstatusProductoLista, Producto } from "@/types/productos";
import { ProveedorIndex } from "@/types/proveedores";
import { usePage } from "@inertiajs/react";

function ProductosEdit() {
  const {
    producto,
    estatus_productos,
    categorias_productos,
    proveedores
  } = usePage<{
    producto: Producto
    estatus_productos: EstatusProductoLista[]
    categorias_productos: CategoriasLista[]
    proveedores: ProveedorIndex[]
  }>().props
  const opcionesEstatus = estatus_productos.map(estatus => ({ value: estatus.id, label: estatus.nombre }))
  const opcionesCategorias = categorias_productos.map(categoria => ({ value: categoria.id, label: categoria.nombre_completo }))
  const opcionesProveedores = proveedores.map(proveedor => ({ value: proveedor.id, label: proveedor.nombre }))

  console.log(producto)

  return (
    <main>
      <PageTitleRouter
        url={route('productos')}
        titulo_url="Productos"
        titulo={producto.nombre}
      />

      <Container>
        {producto.nombre}
      </Container>
    </main>
  )
}

ProductosEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Producto" children={page} />
);

export default ProductosEdit
