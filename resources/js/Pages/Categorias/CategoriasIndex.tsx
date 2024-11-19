import { useMemo } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ColumnsType } from "antd/es/table";
import { ChevronRight } from "lucide-react";

import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { CategoriaProducto, CategoriaProductoIndex } from "@/types/productos";
import TableSearch from "@/Components/Table/TableSearch";

function CategoriasIndex() {
  const { categorias_productos } = usePage<{ categorias_productos: CategoriaProductoIndex[] }>().props;
  console.log(categorias_productos)

  const columns = useMemo<ColumnsType<CategoriaProductoIndex>>(() => [
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      sorter: (a, b) => a.nombre_completo.localeCompare(b.nombre_completo),
      render: (value, record) => (
        <div>{record.nombre_completo}</div>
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

  const filterFunction = (query: string): CategoriaProductoIndex[] => (
    categorias_productos.filter(categoria =>
      categoria.nombre.toLocaleLowerCase().includes(query)
    )
  )


  return (
    <main>

      <section className="bg-white border rounded">
        <div className="flex p-5 justify-between items-center">
          <PageTitle className="mb-0">Categorías</PageTitle>

          <Link
            href={route('categorias.create')}
            className="btn-indigo focus:outline-none inline-block"
          >
            Crear categoria
          </Link>
        </div>

        <TableSearch<CategoriaProductoIndex>
          data={categorias_productos}
          columns={columns}
          detailsRoute={(record: CategoriaProductoIndex) => route('categorias.edit', record.id)}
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
