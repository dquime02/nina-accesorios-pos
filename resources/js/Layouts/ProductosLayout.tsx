import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import TabMenu, { TabElement } from "@/Components/Menu/TabMenu";

interface ProductosLayoutProps {
  title?: string;
  pageTitle: string
  children: React.ReactNode;
}

export default function ProductosLayout({ title, pageTitle, children }: ProductosLayoutProps) {
  const tabLinks: TabElement[] = [
    {
      link: "productos",
      children: "Todos los productos"
    },
    {
      link: "productos.apartados",
      children: "Productos apartados"
    }
  ]

  return (
    <MainLayout title={title}>
      <main>
        <PageTitle>{pageTitle}</PageTitle>

        <TabMenu links={tabLinks} />

        <section>
          {children}
        </section>
      </main>
    </MainLayout>
  )
}
