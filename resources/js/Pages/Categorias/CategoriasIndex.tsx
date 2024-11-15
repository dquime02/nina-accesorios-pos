import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { CategoriaProducto } from "@/types";
import { ChangeEvent, useMemo, useState } from "react";
import { Table } from "antd";
import { ColumnsType } from "antd/es/table";
import TextInput from "@/Components/Form/TextInput";
import { Link, router } from "@inertiajs/react";
import { ChevronRight } from "lucide-react";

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
  const [categoriasFiltered, setCategoriasFiltered] = useState<CategoriaProducto[]>(categorias_productos);
  const [query, setQuery] = useState<string>('')

  console.log(categorias_productos)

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

  const handleBuscarInput = (e: ChangeEvent<HTMLInputElement>) => {
    const query: string = e.target.value
    setQuery(query)

    const filtered: CategoriaProducto[] = categorias_productos.filter(categoria =>
      categoria.nombre.toLocaleLowerCase().includes(query)
    )
    setCategoriasFiltered(filtered)
  }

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

        <div>
          <div className="px-5">
            <TextInput
              type="text"
              value={query}
              placeholder="Buscar..."
              onChange={handleBuscarInput}
            />
          </div>

          <div className="py-5">
            <Table
              columns={columns}
              dataSource={categoriasFiltered}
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
        </div>
      </section>
    </main>
  )
}

CategoriasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Categorías" children={page} />
);

export default CategoriasIndex;
