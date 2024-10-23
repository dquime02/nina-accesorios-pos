import { Link, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import FilterBar from '@/Components/FilterBar/FilterBar';
import Pagination from '@/Components/Pagination/Pagination';
import { PaginatedData, User } from '@/types';
import Table from '@/Components/Table/Table';
import { Trash2 } from 'lucide-react';
import PageTitle from '@/Components/Title/PageTitle';

const UsersIndex = () => {
  const { users } = usePage<{ users: PaginatedData<User> }>().props;
  console.log(users)

  const {
    data,
    meta: { links }
  } = users;

  return (
    <div>
      <PageTitle>Usuarios</PageTitle>
      <div className="flex items-center justify-between mb-6">
        {/* TODO: POR PONER ALGO */}
        <div></div>

        <Link
          className="btn-indigo focus:outline-none"
          href={route('users.create')}
        >
          <span>Crear</span>
          <span className="hidden md:inline"> usuario</span>
        </Link>
      </div>
      <Table
        columns={[
          {
            label: 'Nombre',
            name: 'nombre',

            renderCell: row => (
              <>
                <>{row.nombre_completo}</>
                {row.deleted_at && (
                  <Trash2 size={16} className="ml-2 text-gray-400" />
                )}
              </>
            )
          },
          { label: 'Correo electrónico', name: 'correo_electronico' }
        ]}
        rows={data}
        getRowDetailsUrl={row => route('users.edit', row.id)}
      />
      <Pagination links={links} />
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
UsersIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Usuarios" children={page} />
);

export default UsersIndex;
