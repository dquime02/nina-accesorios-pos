import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function ProveedoresIndex() {
  return (
    <main>
      <PageTitle>Proveedores</PageTitle>
    </main>
  )
}

ProveedoresIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Proveedores" children={page} />
);

export default ProveedoresIndex;
