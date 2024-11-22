import { useForm, usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { Proveedor, ProveedorFormProps } from "@/types/proveedores";
import PageTitleRouter from "@/Components/Title/PageTitleRouter";
import Container from "@/Components/Container/Container";

function ProveedoresEdit() {
  const { proveedor } = usePage<{ proveedor: Proveedor }>().props

  const { data, setData, errors, put, processing } = useForm<ProveedorFormProps>({
    nombre: proveedor.nombre,
    telefonos: proveedor.telefonos || [],
    correos_electronicos: proveedor.correos_electronicos || [],
    direcciones: proveedor.direcciones || [],
    paginas_web: proveedor.paginas_web || [],
  })

  return (
    <main>
      <PageTitleRouter
        url={route('proveedores')}
        titulo_url="Proveedores"
        titulo={proveedor.nombre}
      />

      <Container>

      </Container>
    </main>
  )
}

ProveedoresEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Proveedor" children={page} />
);

export default ProveedoresEdit
