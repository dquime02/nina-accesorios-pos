import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";

function FinanzasIndex() {
  return (
    <main>
      <PageTitle>Finanzas</PageTitle>
    </main>
  )
}

FinanzasIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Finanzas" children={page} />
);

export default FinanzasIndex;
