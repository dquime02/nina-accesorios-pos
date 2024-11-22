import { usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { Proveedor } from "@/types/proveedores";

function ProveedoresEdit() {
  const { proveedor } = usePage<{ proveedores: Proveedor }>().props
  console.log(proveedor)

  return (
    <div></div>
  )
}

ProveedoresEdit.layout = (page: React.ReactNode) => (
  <MainLayout title="Editar Proveedor" children={page} />
);

export default ProveedoresEdit
