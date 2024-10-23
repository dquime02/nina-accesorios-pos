import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function VentasIndex() {
  return (
    <main>
      <PageTitle>Ventas</PageTitle>
    </main>
  )
}

VentasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Ventas" children={page} />
);

export default VentasIndex;
