
import ProductosLayout from "@/Layouts/ProductosLayout";
import TanstackTable, { CustomColumnDef } from "@/Components/Table/TanstackTable";
import TableFilters from "@/Components/Table/TableFilters";
import { ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { Producto } from "@/types";
import { Link } from "@inertiajs/react";

interface ProductosIndexProps {
  productos: Producto[]
}

function ProductosIndex({ productos }: ProductosIndexProps) {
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
        className: 'text-center justify-center'
      }
    },
    {
      header: 'Precio',
      accessorKey: 'precio',
      meta: {
        className: 'text-center justify-center'
      }
    },
    {
      header: 'Stock',
      accessorKey: 'stock',
      meta: {
        className: 'text-center justify-center'
      }
    },
    {
      id: 'Acciones',
      cell: () => (
        <ChevronRight className="text-gray-500" />
      )
    }
  ], [])

  const getRowDetails = (producto: Producto) => route('productos')

  return (
    <section className="bg-white border rounded">
      <TableFilters />

      <TanstackTable data={productos} columns={columns} getRowDetailsUrl={getRowDetails} />
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
