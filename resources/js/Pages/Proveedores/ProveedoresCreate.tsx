import LoadingButton from "@/Components/Button/LoadingButton";
import Container from "@/Components/Container/Container";
import FieldGroup from "@/Components/Form/FieldGroup";
import TextInput from "@/Components/Form/TextInput";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import MainLayout from "@/Layouts/MainLayout";
import { useForm } from "@inertiajs/react";

function ProveedoresCreate() {
  const { data, setData, errors, post, processing } = useForm({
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
                error={errors.nombre}
                value={data.nombre}
                onChange={e => setData('nombre', e.target.value)}
              />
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
