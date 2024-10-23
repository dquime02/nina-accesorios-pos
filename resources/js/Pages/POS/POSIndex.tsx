import MainLayout from "@/Layouts/MainLayout";

function POSIndex() {
  return (
    <main>
      <h1 className="mb-8 text-3xl font-bold">Punto de venta</h1>
    </main>
  )
}

POSIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Punto de venta" children={page} />
);

export default POSIndex;
