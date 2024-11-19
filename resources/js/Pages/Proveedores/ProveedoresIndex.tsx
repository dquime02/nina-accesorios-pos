import { Link, usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { Proveedor } from "@/types/proveedores";
import TableSearch from "@/Components/Table/TableSearch";
import { useMemo } from "react";
import { ColumnsType } from "antd/es/table";
import { ChevronRight } from "lucide-react";

function ProveedoresIndex() {
  const { proveedores } = usePage<{ proveedores: Proveedor[] }>().props

  const columns = useMemo<ColumnsType<Proveedor>>(() => [
    {
      title: 'Nombre',
      dataIndex: 'nombre'
    },
    {
      dataIndex: 'id',
      key: 'acciones',
      render: (row) => (<div className="flex justify-end pr-8"><ChevronRight /></div>)
    }
  ], [])

  const filterFunction = (query: string): Proveedor[] => (
    proveedores.filter(proveedor =>
      proveedor.nombre.toLocaleLowerCase().includes(query)
    )
  )

  return (
    <main>
      <section className="bg-white border rounded">
        <div className="flex p-5 justify-between items-center">
          <PageTitle className="mb-0">Proveedores</PageTitle>

          <Link
            href={route('proveedores.create')}
            className="btn-indigo focus:outline-none inline-block"
          >
            Crear proveedor
          </Link>
        </div>

        <TableSearch
          data={proveedores}
          columns={columns}
          detailsRoute={(record: Proveedor) => route('proveedores.edit', record.id)}
          filterFunction={filterFunction}
        />
      </section>
    </main>
  )
}

ProveedoresIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Proveedores" children={page} />
);

export default ProveedoresIndex;
