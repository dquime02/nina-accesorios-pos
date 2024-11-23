import { router, useForm, usePage } from "@inertiajs/react";
import { Trash2 } from "lucide-react";

import MainLayout from "@/Layouts/MainLayout";
import { PaginaWebProveedorForm, Proveedor, ProveedorFormProps } from "@/types/proveedores";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import Container from "@/Components/Container/Container";
import LoadingButton from "@/Components/Button/LoadingButton";
import OutlineButton from "@/Components/Button/OutlineButton";
import FieldGroup from "@/Components/Form/FieldGroup";
import { FormErrors } from "@/types";
import { DireccionForm } from "@/types/contactos";
import TextInput from "@/Components/Form/TextInput";
import DangerButton from "@/Components/Button/DangerButton";
import DeleteButton from "@/Components/Button/DeleteButton";

function ProveedoresEdit() {
  const { proveedor } = usePage<{ proveedor: Proveedor }>().props

  const { data, setData, errors, put, processing } = useForm<ProveedorFormProps>({
    nombre: proveedor.nombre,
    telefonos: proveedor.telefonos || [],
    correos_electronicos: proveedor.correos_electronicos || [],
    direcciones: proveedor.direcciones || [],
    paginas_web: proveedor.paginas_web || [],
  })
  const errorsTyped = errors as FormErrors;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    put(route('proveedores.update', proveedor.id));
  }

  function destroy() {
    if (confirm('¿Está seguro que desea elmininar este proveedor?')) {
      router.delete(route('proveedores.destroy', proveedor.id));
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

  function handlePaginaInput(index: number, field: keyof PaginaWebProveedorForm, value: string) {
    const nuevasPaginas = [...data.paginas_web]
    nuevasPaginas[index][field] = value
    setData('paginas_web', nuevasPaginas)
  }

  function agregarPagina() {
    setData('paginas_web', [...data.paginas_web, {
      id: 0,
      url: '',
      descripcion: ''
    }])
  }

  function eliminarPagina(index: number) {
    if (confirm('¿Desea eliminar esta página web?')) {
      const paginas = data.paginas_web.filter((_, i) => i !== index)
      setData('paginas_web', paginas)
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
    <main>
      <PageTitleRouter
        url={route('proveedores')}
        titulo_url="Proveedores"
        titulo={proveedor.nombre}
      />

      <Container>
        <form onSubmit={handleSubmit}>
        <div className="grid gap-8 p-8 lg:grid-cols-1">
            <FieldGroup
              label="Nombre"
              name="nombre"
              error={errors.nombre}
            >
              <TextInput
                name="nombre"
                value={data.nombre}
                error={errors.nombre}
                onChange={e => setData('nombre', e.target.value)}
                required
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

            <FieldGroup
              label="Páginas web"
              name="paginas_web"
            >
              {data.paginas_web.map((pagina, index) => {
                return (
                  <div key={index} className="p-4 border rounded">
                    <div className="flex justify-end items-center mb-2">
                      <DangerButton onClick={() => eliminarPagina(index)}><Trash2 /></DangerButton>
                    </div>

                    <div className="grid gap-4 grid-cols-1">
                      <FieldGroup
                        label="Url"
                        error={errorsTyped[`paginas_web.${index}.url`]}
                      >
                        <TextInput
                          type="url"
                          value={pagina.url}
                          onChange={(e) => handlePaginaInput(index, "url", e.target.value)}
                          error={errorsTyped[`paginas_web.${index}.url`]}
                        />
                      </FieldGroup>

                      <FieldGroup
                        label="Descripción"
                        error={errorsTyped[`paginas_web.${index}.descripcion`]}
                      >
                        <TextInput
                          value={pagina.descripcion}
                          onChange={(e) => handlePaginaInput(index, "descripcion", e.target.value)}
                          error={errorsTyped[`paginas_web.${index}.descripcion`]}
                        />
                      </FieldGroup>
                    </div>
                  </div>
                )
              })}

              {data.paginas_web.length < 2 && (
                <OutlineButton
                  onClick={agregarPagina}
                  className="w-full"
                  type="button"
                >
                  Agregar página
                </OutlineButton>
              )}
            </FieldGroup>
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            {!proveedor.deleted_at && (
                <DeleteButton onDelete={destroy}>Eliminar proveedor</DeleteButton>
            )}
            <LoadingButton
              loading={processing}
              type="submit"
              className="ml-auto btn-indigo"
            >
              Guardar Cambios
            </LoadingButton>
          </div>
        </form>
      </Container>
    </main>
  )
}

ProveedoresEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Proveedor" children={page} />
);

export default ProveedoresEdit
