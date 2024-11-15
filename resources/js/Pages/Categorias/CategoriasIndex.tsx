import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { CategoriaProducto } from "@/types";
import { ChangeEvent, useMemo, useState } from "react";
import { Table } from "antd";
import { ColumnsType } from "antd/es/table";
import TextInput from "@/Components/Form/TextInput";
import { Link, router } from "@inertiajs/react";
import { ChevronRight } from "lucide-react";
import TableSearch from "@/Components/Table/TableSearch";

interface CategoriasIndexProps {
  categorias_productos: CategoriaProducto[]
}

function mostrarNombreCategoria(categoria: CategoriaProducto): string {
  if (categoria.categoria_producto_padre) {
    return `${mostrarNombreCategoria(categoria.categoria_producto_padre)} / ${categoria.nombre}`;
  }

  return categoria.nombre;
}

function CategoriasIndex({ categorias_productos }: CategoriasIndexProps) {
  const columns = useMemo<ColumnsType<CategoriaProducto>>(() => [
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      sorter: (a, b) => a.nombre.localeCompare(b.nombre),
      render: (value, record) => (
        <div>{mostrarNombreCategoria(record)}</div>
      )
    },
    {
      title: 'Descripción',
      dataIndex: 'descripcion',
      key: 'descripcion'
    },
    {
      dataIndex: 'id',
      key: 'acciones',
      render: (row) => (<div className="flex justify-end pr-8"><ChevronRight /></div>)
    }
  ], [])

  const filterFunction = (query: string): CategoriaProducto[] => (
    categorias_productos.filter(categoria =>
      categoria.nombre.toLocaleLowerCase().includes(query)
    )
  )


  return (
    <main>
      <PageTitle>Categorías</PageTitle>

      <section className="bg-white border rounded">

        <div className="flex p-5 justify-end">
          <Link
            href={route('categorias.create')}
            className="btn-indigo focus:outline-none"
          >
            Crear categoria
          </Link>
        </div>

        <TableSearch
          data={categorias_productos}
          columns={columns}
          detailsRoute={(record: CategoriaProducto) => route('categorias.edit', record.id)}
          filterFunction={filterFunction}
        />
      </section>
    </main>
  )
}

CategoriasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Categorías" children={page} />
);

export default CategoriasIndex;
