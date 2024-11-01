
import { useMemo } from "react";
import { ChevronRight } from "lucide-react";

import ProductosLayout from "@/Layouts/ProductosLayout";
import TanstackTable, { CustomColumnDef } from "@/Components/Table/TanstackTable";
import TableFilters from "@/Components/Table/TableFilters";
import { EstatusProducto, Producto } from "@/types";

interface ProductosIndexProps {
  productos: Producto[]
  estatus_productos: EstatusProducto[]
}

function ProductosIndex({ productos, estatus_productos }: ProductosIndexProps) {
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

  return (
    <section className="bg-white border rounded">
      <TableFilters
        titulo="Todos los productos"
        estatus={estatus_productos}
      />

      <TanstackTable
        data={productos}
        columns={columns}
        getRowDetailsUrl={row => route('productos.edit', row.id)}
      />
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
