
import { ChangeEvent, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Table, Tag } from "antd";
import { ColumnsType } from "antd/es/table";
import { router } from "@inertiajs/react";

import ProductosLayout from "@/Layouts/ProductosLayout";
import { EstatusProducto, Producto } from "@/types";
import TextInput from "@/Components/Form/TextInput";

interface ProductosIndexProps {
  productos: Producto[]
  estatus_productos: EstatusProducto[]
}

interface EstatusProductoComponentProps {
  estatus_producto: EstatusProducto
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

function ProductosIndex({ productos, estatus_productos }: ProductosIndexProps) {
  const [productosFiltered, setProductosFiltered] = useState<Producto[]>(productos);
  const [query, setQuery] = useState('')

  const cols = useMemo<ColumnsType<Producto>>(() => [
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      key: 'nombre',
      sorter: (a, b) => a.nombre.localeCompare(b.nombre)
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
        <EstatusProductoComponent estatus_producto={producto.estatus_producto} />
      ),
      filters: estatus_productos.map(estatus => ({text: estatus.nombre, value: estatus.id})),
      onFilter: (value, producto) => producto.estatus_producto.id == value,
      sorter: (a, b) => a.estatus_producto.nombre.localeCompare(b.estatus_producto.nombre)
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
      sorter: (a, b) => a.costo - b.costo
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      sorter: (a, b) => a.costo - b.costo
    },
    {
      dataIndex: 'id',
      key: 'acciones',
      render: (row) => (<ChevronRight />)
    }
  ], [])

  const handleBuscarInput = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setQuery(query)

    const filtered = productos.filter(producto =>
      producto.nombre.toLocaleLowerCase().includes(query)
    )
    setProductosFiltered(filtered)
  }

  return (
    <section className="bg-white border rounded">
      <div className="p-5">
        <TextInput
          type="text"
          value={query}
          onChange={handleBuscarInput}
        />
      </div>

      <div className="py-5 overflow-x-auto">
        <Table
          columns={cols}
          dataSource={productosFiltered}
          rowKey='id'
          onRow={(record) => ({
              onClick: e => router.get(route('productos.edit', record.id)),
              className: 'hover:cursor-pointer'
            })
          }
          onHeaderRow={r => ({
            className: 'text-lg'
          })}
        />
      </div>
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
