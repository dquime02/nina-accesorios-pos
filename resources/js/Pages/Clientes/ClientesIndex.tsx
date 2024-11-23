import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import { ClienteIndex } from '@/types/clientes';
import PageTitle from '@/Components/Title/PageTitle';
import TableSearch from '@/Components/Table/TableSearch';
import { ColumnsType } from 'antd/es/table';

function ClientesIndex() {
  const { clientes } = usePage<{ clientes: ClienteIndex[] }>().props;

  const columns = useMemo<ColumnsType<ClienteIndex>>(() => [
    {
      title: 'Nombre',
      dataIndex: 'nombre_completo'
    },
    {
      dataIndex: 'id',
      key: 'acciones',
      render: (row) => (<div className="flex justify-end pr-8"><ChevronRight /></div>)
    }
  ], [])

  const filterFunction = (query: string): ClienteIndex[] => (
    clientes.filter(cliente =>
      cliente.nombre.toLocaleLowerCase().includes(query)
    )
  )

  return (
    <main>
      <section className="bg-white border rounded">
        <div className="flex p-5 justify-between items-center">
            <PageTitle className="mb-0">Clientes</PageTitle>

            <Link
              href={route('clientes')}
              className="btn-indigo focus:outline-none inline-block"
            >
              Crear cliente
            </Link>
          </div>

          <TableSearch<ClienteIndex>
            data={clientes}
            columns={columns}
            detailsRoute={(record: ClienteIndex) => route('clientes.edit', record.id)}
            filterFunction={filterFunction}
          />
      </section>
    </main>
  );
}

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
ClientesIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Clientes" children={page} />
);

export default ClientesIndex;
