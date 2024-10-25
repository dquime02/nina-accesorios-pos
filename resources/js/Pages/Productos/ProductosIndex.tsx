import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import ProductosLayout from "@/Layouts/ProductosLayout";

function ProductosIndex() {
  return (
    <main>
      <section>
        Table Productos
      </section>
    </main>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
