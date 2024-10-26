import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function CategoriasIndex() {
  return (
    <main>
      Categorias
    </main>
  )
}

CategoriasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Categorías" children={page} />
);

export default CategoriasIndex;
