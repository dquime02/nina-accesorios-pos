import { useForm } from "@inertiajs/react";
import { Trash2 } from "lucide-react";

import DangerButton from "@/Components/Button/DangerButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import LoadingButton from "@/Components/Button/LoadingButton";
import OutlineButton from "@/Components/Button/OutlineButton";
import PrimaryButton from "@/Components/Button/PrimaryButton";
import Container from "@/Components/Container/Container";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { CorreoElectronicoForm, DireccionForm, TelefonoForm } from "@/types/contactos";
import { PaginaWebProveedorForm } from "@/types/proveedores";


interface ProveedorCreateFormProps {
  nombre: string
  telefonos: TelefonoForm[]
  correos_electronicos: CorreoElectronicoForm[]
  direcciones: DireccionForm[]
  paginas_web: PaginaWebProveedorForm[]
}

function ProveedoresCreate() {
  const { data, setData, errors, post, processing } = useForm<ProveedorCreateFormProps>({
    nombre: '',
    telefonos: [],
    correos_electronicos: [],
    direcciones: [],
    paginas_web: [],
  })

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    post(route('proveedores.store'));
  }

  function handleTelefonoInput(index: number, value: string) {
    const telefonosNuevos = [...data.telefonos]
    telefonosNuevos[index] = { telefono: value }
    setData('telefonos', telefonosNuevos)
  }

  function agregarTelefono() {
    setData('telefonos', [...data.telefonos, { telefono: '' }])
  }

  function eliminarTelefono(index: number) {
    const telefonos = data.telefonos.filter((_, i) => i !== index)
    setData('telefonos', telefonos)
  }

  function handleCorreoInput(index: number, value: string) {
    const correosNuevos = [...data.correos_electronicos]
    correosNuevos[index] = { correo_electronico: value }
    setData('correos_electronicos', correosNuevos)
  }

  function agregarCorreo() {
    setData('correos_electronicos', [...data.correos_electronicos, { correo_electronico: '' }])
  }

  function eliminarCorreo(index: number) {
    const correo = data.correos_electronicos.filter((_, i) => i !== index)
    setData('correos_electronicos', correo)
  }

  return (
    <main>
      <PageTitleRouter
        url={route('proveedores')}
        titulo_url="Proveedores"
        titulo="Crear"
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
              />
            </FieldGroup>

            <FieldGroup
              label="Telefonos"
              name="telefonos"
              error={errors.telefonos}
            >
              {data.telefonos.map((telefono, index) => {
                return (
                  <div className="flex gap-2">
                    <TextInput
                      key={index}
                      error={errors.telefonos}
                      value={telefono.telefono}
                      type="tel"
                      onChange={(e) => handleTelefonoInput(index, e.target.value)}
                    />

                    <DangerButton type="button" onClick={() => eliminarTelefono(index)}><Trash2 /></DangerButton>
                  </div>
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
              error={errors.correos_electronicos}
            >
              {data.correos_electronicos.map((correo, index) => {
                return (
                  <div className="flex gap-2">
                    <TextInput
                      key={index}
                      error={errors.correos_electronicos}
                      value={correo.correo_electronico}
                      type="email"
                      onChange={(e) => handleCorreoInput(index, e.target.value)}
                    />

                    <DangerButton type="button" onClick={() => eliminarCorreo(index)}><Trash2 /></DangerButton>
                  </div>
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
          </div>

          <div className="flex items-center justify-end px-8 py-4 bg-gray-100 border-t border-gray-200">
            <LoadingButton
              loading={processing}
              type="submit"
              className="btn-indigo"
            >
              Crear proveedor
            </LoadingButton>
          </div>
        </form>
      </Container>
    </main>

  )
}

ProveedoresCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Proveedor" children={page} />
);

export default ProveedoresCreate
