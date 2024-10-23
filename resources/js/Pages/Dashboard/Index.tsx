import { usePage } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import { PageProps } from '@/types';
import PageTitle from '@/Components/Title/PageTitle';

function DashboardPage() {
  const { auth: { user } } = usePage<PageProps>().props

  return (
    <div>
      <PageTitle>Dashboard</PageTitle>
      <p className="mb-12 leading-normal">
        Hola, {user.nombre}! Bienvenido al sistema.
      </p>
    </div>
  );
}

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
DashboardPage.layout = (page: React.ReactNode) => (
  <MainLayout title="Dashboard" children={page} />
);

export default DashboardPage;
