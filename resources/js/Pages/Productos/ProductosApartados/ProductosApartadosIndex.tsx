import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import ProductosLayout from "@/Layouts/ProductosLayout";

function ProductosIndex() {
  return (
    <main>
      <section>
        Table Productos Apartados
      </section>
    </main>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos Apartados" children={page} />
);
export default ProductosIndex;
