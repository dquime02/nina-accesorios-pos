import React from 'react';
import { Head } from '@inertiajs/react';
import { Link, usePage, useForm, router } from '@inertiajs/react';

import MainLayout from '@/Layouts/MainLayout';
import DeleteButton from '@/Components/Button/DeleteButton';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import TrashedMessage from '@/Components/Messages/TrashedMessage';
import FieldGroup from '@/Components/Form/FieldGroup';
import PageTitle from '@/Components/Title/PageTitle';
import { Cliente, ClienteFormProps } from '@/types/clientes';
import { FormErrors } from '@/types';
import { DireccionForm } from '@/types/contactos';
import OutlineButton from '@/Components/Button/OutlineButton';
import DangerButton from '@/Components/Button/DangerButton';
import { Trash2 } from 'lucide-react';

function ClientesEdit() {
  const { cliente } = usePage<{ cliente: Cliente }>().props;

  const { data, setData, errors, put, processing } = useForm<ClienteFormProps>({
    nombre: cliente.nombre || '',
    apellido_paterno: cliente.apellido_paterno || '',
    apellido_materno: cliente.apellido_materno || '',
    telefonos: cliente.telefonos || [],
    correos_electronicos: cliente.correos_electronicos || [],
    direcciones: [],

  });
  const errorsTyped = errors as FormErrors;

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

  function handleTelefonoInput(index: number, value: string) {
    const telefonosNuevos = [...data.telefonos]
    telefonosNuevos[index] = { id: telefonosNuevos[index].id || 0, numero: value }
    setData('telefonos', telefonosNuevos)
  }

  function agregarTelefono() {
    setData('telefonos', [...data.telefonos, { numero: '' }])
  }

  function eliminarTelefono(index: number) {
    if (confirm('¿Desea eliminar este teléfono?')) {
      const telefonos = data.telefonos.filter((_, i) => i !== index)
      setData('telefonos', telefonos)
    }
  }

  function handleCorreoInput(index: number, value: string) {
    const correosNuevos = [...data.correos_electronicos]
    correosNuevos[index] = { id: correosNuevos[index].id || 0, correo_electronico: value }
    setData('correos_electronicos', correosNuevos)
  }

  function agregarCorreo() {
    setData('correos_electronicos', [...data.correos_electronicos, { correo_electronico: '' }])
  }

  function eliminarCorreo(index: number) {
    if (confirm('Desea eliminar este correo electrónico?')) {
      const correo = data.correos_electronicos.filter((_, i) => i !== index)
      setData('correos_electronicos', correo)
    }
  }

  function handleDireccionInput(index: number, field: keyof DireccionForm, value: string) {
    const nuevasDirecciones = [...data.direcciones]
    nuevasDirecciones[index][field] = value
    setData('direcciones', nuevasDirecciones)
  }

  function agregarDireccion() {
    setData('direcciones', [...data.direcciones, {
      id: 0,
      calle: '',
      colonia: '',
      codigo_postal: '',
      ciudad: '',
      estado: '',
      ubicacion: '',
    }])
  }

  function eliminarDireccion(index: number) {
    if (confirm('¿Desea eliminar esta dirección?')) {
      const direccion = data.direcciones.filter((_, i) => i !== index)
      setData('direcciones', direccion)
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
          <div className="grid gap-8 p-8 lg:grid-cols-1">
            <FieldGroup label="Nombre" name="nombre" error={errors.nombre}>
              <TextInput
                name="nombre"
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Apellido Paterno" name="apellido_paterno" error={errors.apellido_paterno}>
              <TextInput
                name="apellido_paterno"
                error={errors.apellido_paterno}
                value={data.apellido_paterno}
                onChange={e => setData('apellido_paterno', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Apellido Materno" name="apellido_materno" error={errors.apellido_materno}>
              <TextInput
                name="apellido_materno"
                error={errors.apellido_materno}
                value={data.apellido_materno}
                onChange={e => setData('apellido_materno', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup
              label="Telefonos"
              name="telefonos"
            >
              {data.telefonos.map((telefono, index) => {
                return (
                  <FieldGroup
                    key={index}
                    error={errorsTyped[`telefonos.${index}.numero`]}
                  >
                    <div key={index} className="flex gap-2">
                      <TextInput
                        error={errorsTyped[`telefonos.${index}.numero`]}
                        value={telefono.numero}
                        type="tel"
                        onChange={(e) => handleTelefonoInput(index, e.target.value)}
                        required
                      />
                      <DangerButton type="button" onClick={() => eliminarTelefono(index)}><Trash2 /></DangerButton>
                    </div>
                  </FieldGroup>
                )
              })}

              {data.telefonos.length < 2 && (
                <OutlineButton
                  onClick={agregarTelefono}
                  className="w-full"
                  type="button"
                >
                  Agregar teléfono
                </OutlineButton>
              )}
            </FieldGroup>

            <FieldGroup
              label="Correos electrónicos"
              name="correos_electronicos"
            >
              {data.correos_electronicos.map((correo, index) => {
                return (
                  <FieldGroup
                    key={index}
                    error={errorsTyped[`correos_electronicos.${index}.correo_electronico`]}
                  >
                    <div className="flex gap-2">
                      <TextInput
                        key={index}
                        error={errorsTyped[`correos_electronicos.${index}.correo_electronico`]}
                        value={correo.correo_electronico}
                        type="email"
                        onChange={(e) => handleCorreoInput(index, e.target.value)}
                        required
                      />

                      <DangerButton type="button" onClick={() => eliminarCorreo(index)}><Trash2 /></DangerButton>
                    </div>
                  </FieldGroup>

                )
              })}

              {data.correos_electronicos.length < 2 && (
                <OutlineButton
                  onClick={agregarCorreo}
                  className="w-full"
                  type="button"
                >
                  Agregar correo
                </OutlineButton>
              )}
            </FieldGroup>

            <FieldGroup
              label="Dirección"
              name="direcciones"
            >
              {data.direcciones.map((direccion, index) => {
                return (
                  <div key={index} className="p-4 border rounded">
                    <div className="flex justify-end items-center mb-2">
                      <DangerButton onClick={() => eliminarDireccion(index)}><Trash2 /></DangerButton>
                    </div>

                    <div className="grid gap-4 grid-cols-1">
                      <FieldGroup
                        label="Calle"
                        error={errorsTyped[`direcciones.${index}.calle`]}
                      >
                        <TextInput
                          value={direccion.calle}
                          onChange={(e) => handleDireccionInput(index, "calle", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.calle`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Colonia"
                        error={errorsTyped[`direcciones.${index}.colonia`]}
                        >
                        <TextInput
                          value={direccion.colonia}
                          onChange={(e) => handleDireccionInput(index, "colonia", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.colonia`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Código Postal"
                        error={errorsTyped[`direcciones.${index}.codigo_postal`]}
                        >
                        <TextInput
                          value={direccion.codigo_postal}
                          onChange={(e) => handleDireccionInput(index, "codigo_postal", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.codigo_postal`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Ciudad"
                        error={errorsTyped[`direcciones.${index}.ciudad`]}
                        >
                        <TextInput
                          value={direccion.ciudad}
                          onChange={(e) => handleDireccionInput(index, "ciudad", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.ciudad`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Estado"
                        error={errorsTyped[`direcciones.${index}.estado`]}
                        >
                        <TextInput
                          value={direccion.estado}
                          onChange={(e) => handleDireccionInput(index, "estado", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.estado`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Ubicación"
                        error={errorsTyped[`direcciones.${index}.ubicacion`]}
                        >
                        <TextInput
                          value={direccion.ubicacion}
                          onChange={(e) => handleDireccionInput(index, "ubicacion", e.target.value)}
                          error={errorsTyped[`direcciones.${index}.ubicacion`]}
                        />
                      </FieldGroup>
                    </div>
                  </div>
                )
              })}

              {data.direcciones.length < 1 && (
                <OutlineButton
                  onClick={agregarDireccion}
                  className="w-full"
                  type="button"
                >
                  Agregar dirección
                </OutlineButton>
              )}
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
