import { Link, useForm } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import PageTitle from '@/Components/Title/PageTitle';

const UsersCreate = () => {
  const { data, setData, errors, post, processing } = useForm({
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    correo_electronico: '',
    password: '',
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('users.store'));
  }

  return (
    <div>
      <div>
        <PageTitle>
          <Link
            href={route('users')}
            className="text-indigo-600 hover:text-indigo-700"
          >
            Usuarios
          </Link>
          <span className="font-medium text-indigo-600"> /</span> Crear
        </PageTitle>
      </div>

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
              label="Apellido Paterno"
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

            <FieldGroup label="Correo electrónico" name="email" error={errors.correo_electronico}>
              <TextInput
                name="correo_electronico"
                type="email"
                error={errors.correo_electronico}
                value={data.correo_electronico}
                onChange={e => setData('correo_electronico', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Contraseña"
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

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Create User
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
UsersCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Create User" children={page} />
);

export default UsersCreate;
