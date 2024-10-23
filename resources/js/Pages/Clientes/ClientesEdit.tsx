import React from 'react';
import { Head } from '@inertiajs/react';
import { Link, usePage, useForm, router } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import DeleteButton from '@/Components/Button/DeleteButton';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import TrashedMessage from '@/Components/Messages/TrashedMessage';
import { Cliente } from '@/types';
import FieldGroup from '@/Components/Form/FieldGroup';
import PageTitle from '@/Components/Title/PageTitle';

const ClientesEdit = () => {
  const { cliente } = usePage<{ cliente: Cliente }>().props;
  const { data, setData, errors, put, processing } = useForm({
    nombre: cliente.nombre || '',
    telefono: cliente.telefono || '',
    correo_electronico: cliente.correo_electronico || ''
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    put(route('clientes.update', cliente.id));
  }

  function destroy() {
    if (confirm('¿Está seguro que desea eliminar este cliente?')) {
      router.delete(route('clientes.destroy', cliente.id));
    }
  }

  function restore() {
    if (confirm('¿Está seguro que desea restaurar este cliente?')) {
      router.put(route('clientes.restore', cliente.id));
    }
  }

  return (
    <div>
      <Head title={data.nombre} />

      <PageTitle>
        <Link
          href={route('clientes')}
          className="text-indigo-600 hover:text-indigo-700"
        >
          Clientes
        </Link>
        <span className="mx-2 font-medium text-indigo-600">/</span>
        {data.nombre}
      </PageTitle>

      {cliente.deleted_at && (
        <TrashedMessage
          message="Este cliente ha sido eliminado."
          onRestore={restore}
        />
      )}

      <div className="max-w-3xl overflow-hidden bg-white rounded shadow">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 p-8 lg:grid-cols-2">
            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Teléfono" name="telefono" error={errors.telefono}>
              <TextInput
                name="telefono"
                error={errors.telefono}
                value={data.telefono}
                onChange={e => setData('telefono', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Correo electrónico" name="correo_electronico" error={errors.correo_electronico}>
              <TextInput
                name="correo_electronico"
                type='email'
                error={errors.correo_electronico}
                value={data.correo_electronico}
                onChange={e => setData('correo_electronico', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center px-8 py-4 bg-gray-100 border-t border-gray-200">
            {!cliente.deleted_at && (
              <DeleteButton onDelete={destroy}>
                Eliminar cliente
              </DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Actualizar cliente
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
ClientesEdit.layout = (page: React.ReactNode) => <MainLayout children={page} />;

export default ClientesEdit;
