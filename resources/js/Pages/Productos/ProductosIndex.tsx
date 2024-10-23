import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function ProductosIndex() {
  return (
    <main>
      <PageTitle>Productos</PageTitle>
    </main>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Productos" children={page} />
);

export default ProductosIndex;
