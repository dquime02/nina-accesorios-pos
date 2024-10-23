import React from 'react';
import { Head } from '@inertiajs/react';
import { Link, usePage, useForm, router } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import DeleteButton from '@/Components/Button/DeleteButton';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import TrashedMessage from '@/Components/Messages/TrashedMessage';
import { User } from '@/types';
import FieldGroup from '@/Components/Form/FieldGroup';
import PageTitle from '@/Components/Title/PageTitle';

const UsersEdit = () => {
  const { user } = usePage<{
    user: User & { password: string };
  }>().props;

  const { data, setData, errors, put, processing } = useForm({
    nombre: user.nombre || '',
    apellido_paterno: user.apellido_paterno || '',
    apellido_materno: user.apellido_materno || '',
    correo_electronico: user.correo_electronico || '',
    password: user.password || ''
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    put(route('users.update', user.id));
  }

  function destroy() {
    if (confirm('¿Está seguro que desea elmininar este usuario?')) {
      router.delete(route('users.destroy', user.id));
    }
  }

  function restore() {
    if (confirm('¿Está seguro que desea restaurar este usuario?')) {
      router.put(route('users.restore', user.id));
    }
  }

  return (
    <div>
      <Head title={`${data.nombre} ${data.apellido_paterno}`} />
      <div className="flex justify-start max-w-lg">
        <PageTitle>
          <Link
            href={route('users')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Usuarios
          </Link>
          <span className="mx-2 font-medium text-indigo-600">/</span>
          {data.nombre} {data.apellido_paterno}
        </PageTitle>
      </div>

      {user.deleted_at && (
        <TrashedMessage
          message="Este usuario ha sido eliminado."
          onRestore={restore}
        />
      )}

      <div className="max-w-3xl overflow-hidden bg-white rounded shadow">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 p-8 lg:grid-cols-2">
            <FieldGroup
              label="Nombre"
              name="nombre"
              error={errors.nombre}
            >
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Apellido paterno"
              name="apellido_paterno"
              error={errors.apellido_paterno}
            >
              <TextInput
                name="apellido_paterno"
                error={errors.apellido_paterno}
                value={data.apellido_paterno}
                onChange={e => setData('apellido_paterno', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Apellido Materno"
              name="apellido_materno"
              error={errors.apellido_materno}
            >
              <TextInput
                name="apellido_materno"
                error={errors.apellido_materno}
                value={data.apellido_materno}
                onChange={e => setData('apellido_materno', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Correo electrónico" name="correo_electronico" error={errors.correo_electronico}>
              <TextInput
                name="correo_electronico"
                type="email"
                error={errors.correo_electronico}
                value={data.correo_electronico}
                onChange={e => setData('correo_electronico', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Password"
              name="password"
              error={errors.password}
            >
              <TextInput
                name="password"
                type="password"
                error={errors.password}
                value={data.password}
                onChange={e => setData('password', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center px-8 py-4 bg-gray-100 border-t border-gray-200">
            {!user.deleted_at && (
              <DeleteButton onDelete={destroy}>Eliminar usuario</DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Actualizar usuario
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
UsersEdit.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default UsersEdit;
