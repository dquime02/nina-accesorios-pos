import MainLayout from "@/Layouts/MainLayout";

function CategoriasCreate() {
  return (
    <div>Hola mundo</div>
  )
}

CategoriasCreate.layout = (page: React.ReactNode) => (
  <MainLayout title="Crear Categoría" children={page} />
);

export default CategoriasCreate;
