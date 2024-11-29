import MainLayout from "@/Layouts/MainLayout";

function VentasIndex() {

  return (
    <main>
      Ventas
    </main>
  )
}

VentasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Ventas" children={page} />
);

export default VentasIndex;
