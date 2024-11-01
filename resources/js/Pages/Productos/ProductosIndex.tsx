
import ProductosLayout from "@/Layouts/ProductosLayout";
import TanstackTable, { CustomColumnDef } from "@/Components/Table/TanstackTable";
import TableFilters from "@/Components/Table/TableFilters";
import { ChevronRight } from "lucide-react";
import { useMemo } from "react";

interface Producto {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
}

const productos_data: Producto[] = [
  {
    id: 1,
    nombre: 'Collar',
    costo: 50,
    precio: 100,
    stock: 1,
    descripcion: 'Descripcion de prueba'
  },
  {
    id: 2,
    nombre: 'Otro collar',
    costo: 50,
    precio: 100,
    stock: 1,
    descripcion: 'Descripcion de prueba 2'
  },
]

function ProductosIndex() {
  const columns = useMemo<CustomColumnDef<Producto>[]>(() => [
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
      accessorKey: 'costo',
      meta: {
        className: 'string'
      }
    },
    {
      header: 'Precio',
      accessorKey: 'precio',
      meta: {
        className: 'text-center'
      }
    },
    {
      header: 'Stock',
      accessorKey: 'stock',
      meta: {
        className: 'text-center'
      }
    },
    {
      id: 'Acciones',
      cell: props => (
        <button><ChevronRight /></button>
      )
    }
  ], [])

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
