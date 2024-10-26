
import ProductosLayout from "@/Layouts/ProductosLayout";
import TanstackTable from "@/Components/Table/TanstackTable";
import TableFilters from "@/Components/Table/TableFilters";

function ProductosIndex() {
  return (
    <section className="bg-white border rounded">
      <TableFilters />

      <TanstackTable />
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
