import { Link, useForm } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import PageTitle from '@/Components/Title/PageTitle';

const ClientesCreate = () => {
  const { data, setData, errors, post, processing } = useForm({
    nombre: '',
    telefono: '',
    correo_electronico: ''
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('clientes.store'));
  }

  return (
    <div>
      <div>
        <PageTitle>
          <Link
            href={route('clientes')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Clientes
          </Link>
          <span className="font-medium text-indigo-600"> /</span> Crear
        </PageTitle>
      </div>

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

            <FieldGroup label="Correo Electrónico" name="correo_electronico" error={errors.correo_electronico}>
              <TextInput
                name="correo_electronico"
                error={errors.correo_electronico}
                value={data.correo_electronico}
                onChange={e => setData('correo_electronico', e.target.value)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Crear Cliente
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
ClientesCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Cliente" children={page} />
);

export default ClientesCreate;
