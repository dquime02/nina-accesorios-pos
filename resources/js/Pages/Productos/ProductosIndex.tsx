import { useMemo } from "react";
import { ChevronRight } from "lucide-react";
import { Tag } from "antd";
import { ColumnsType } from "antd/es/table";
import { Link, usePage } from "@inertiajs/react";

import ProductosLayout from "@/Layouts/ProductosLayout";
import { EstatusProductoLista, ProductoIndex } from "@/types/productos";
import PageTitle from "@/Components/Title/PageTitle";
import TableSearch from "@/Components/Table/TableSearch";
import { urlImagen } from "@/utils";

interface EstatusProductoComponentProps {
  estatus_producto: EstatusProductoLista
}

function EstatusProductoComponent({ estatus_producto }: EstatusProductoComponentProps) {
  type colorsType = {
    [key: string]: string
  }

  const colors: colorsType = {
    'Disponible': 'blue',
    'No disponible': 'red',
  }

  return (
    <Tag color={colors[estatus_producto.nombre]}>{estatus_producto.nombre}</Tag>
  )
}

function ProductosIndex() {
  const { productos, estatus_productos } = usePage<{
    productos: ProductoIndex[]
    estatus_productos: EstatusProductoLista[]
  }>().props;
  console.log(productos)

  const columns = useMemo<ColumnsType<ProductoIndex>>(() => [
    {
      title: 'Nombre',
      key: 'nombre',
      sorter: (a, b) => a.nombre.localeCompare(b.nombre),
      render: (row, producto) => (
        <div className="flex gap-2 items-center">
          <img className="rounded w-20 h-20" src={urlImagen(producto.foto)} alt="foto" />
          <p>{producto.nombre}</p>
        </div>
      )
    },
    {
      title: 'Descripción',
      dataIndex: 'descripcion',
      key: 'descripcion'
    },
    {
      title: 'Estatus',
      key: 'estatus',
      render: (row, producto) => (
        <EstatusProductoComponent estatus_producto={producto.estatus} />
      ),
      filters: estatus_productos.map(estatus => ({text: estatus.nombre, value: estatus.id})),
      onFilter: (value, producto) => producto.estatus.id == value,
      sorter: (a, b) => a.estatus.nombre.localeCompare(b.estatus.nombre)
    },
    {
      title: 'Costo',
      dataIndex: 'costo',
      key: 'costo',
      sorter: (a, b) => a.costo - b.costo
    },
    {
      title: 'Precio',
      dataIndex: 'precio',
      key: 'precio',
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      sorter: (a, b) => a.stock - b.stock
    },
    {
      dataIndex: 'id',
      key: 'acciones',
      render: (row) => (<ChevronRight />)
    }
  ], [])

  const filterFunction = (query: string): ProductoIndex[] => (
    productos.filter(producto =>
      producto.nombre.toLocaleLowerCase().includes(query)
    )
  )

  return (
    <main>
      <section className="bg-white border rounded">
        <div className="flex p-5 justify-between items-center">
          <PageTitle className="mb-0">Productos</PageTitle>

          <Link
            href={route('productos.create')}
            className="btn-indigo focus:outline-none inline-block"
          >
            Crear producto
          </Link>
        </div>

        <TableSearch<ProductoIndex>
          data={productos}
          columns={columns}
          detailsRoute={(record: ProductoIndex) => route('productos.edit', record.id)}
          filterFunction={filterFunction}
        />
      </section>
    </main>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" children={page} />
);

export default ProductosIndex;
