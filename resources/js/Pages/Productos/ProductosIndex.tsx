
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
        className: 'text-center'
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
        <Link href="#"><ChevronRight className="p-2  rounded-full hover:bg-gray-300" size={40} /></Link>
      )
    }
  ], [])

  return (
    <section className="bg-white border rounded">
      <TableFilters />

      <TanstackTable data={productos} columns={columns} />
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
