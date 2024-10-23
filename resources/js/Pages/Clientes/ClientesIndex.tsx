import { Link, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Pagination from '@/Components/Pagination/Pagination';
import { Cliente, PaginatedData } from '@/types';
import Table from '@/Components/Table/Table';
import { Trash2 } from 'lucide-react';
import PageTitle from '@/Components/Title/PageTitle';

function ClientesIndex() {
  const { clientes } = usePage<{
    clientes: PaginatedData<Cliente>;
  }>().props;

  const {
    data,
    meta: { links }
  } = clientes;

  return (
    <div>
      <PageTitle>Clientes</PageTitle>
      <div className="flex items-center justify-between mb-6">
        {/* TODO: POR PONER ALGO */}
        <div></div>

        <Link
          className="btn-indigo focus:outline-none"
          href={route('clientes.create')}
        >
          <span>Crear</span>
          <span className="hidden md:inline"> cliente</span>
        </Link>
      </div>
      <Table
        columns={[
          {
            label: 'Nombre',
            name: 'nombre',
            renderCell: row => (
              <>
                {row.nombre}
                {row.deleted_at && (
                  <Trash2 size={16} className="ml-2 text-gray-400" />
                )}
              </>
            )
          },
          { label: 'Teléfono', name: 'telefono' },
          { label: 'Correo electrónico', name: 'correo_electronico', colSpan: 2 }
        ]}
        rows={data}
        getRowDetailsUrl={row => route('clientes.edit', row.id)}
      />
      <Pagination links={links} />
    </div>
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
