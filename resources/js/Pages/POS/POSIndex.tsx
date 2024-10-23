import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function POSIndex() {
  return (
    <main>
      <PageTitle>Punto de venta</PageTitle>
    </main>
  )
}

POSIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Punto de venta" children={page} />
);

export default POSIndex;
