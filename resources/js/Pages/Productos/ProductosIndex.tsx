
import ProductosLayout from "@/Layouts/ProductosLayout";
import TanstackTable from "@/Components/Table/TanstackTable";
import TableFilters from "@/Components/Table/TableFilters";
import { ColumnDef } from "@tanstack/react-table";

interface Producto {
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
}

const productos_data: Producto[] = [
  {
    nombre: 'Collar',
    costo: 50,
    precio: 100,
    stock: 1,
    descripcion: 'Descripcion de prueba'
  },
  {
    nombre: 'Otro collar',
    costo: 50,
    precio: 100,
    stock: 1,
    descripcion: 'Descripcion de prueba 2'
  },
]

function ProductosIndex() {
  const columns: ColumnDef<Producto>[] = [
    {
      header: 'Nombre',
      accessorKey: 'nombre',
    },
    {
      header: 'Descripcion',
      accessorKey: 'descripcion'
    },
    {
      header: 'Costo',
      accessorKey: 'costo'
    },
    {
      header: 'Precio',
      accessorKey: 'precio'
    },
    {
      header: 'Stock',
      accessorKey: 'stock'
    },
  ]

  return (
    <section className="bg-white border rounded">
      <TableFilters />

      <TanstackTable data={productos_data} columns={columns} />
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
