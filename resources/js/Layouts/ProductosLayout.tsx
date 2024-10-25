import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { Link } from "@inertiajs/react";
import classNames from "classnames";
import { isActiveLink } from "@/utils";

interface ProductosLayoutProps {
  title?: string;
  pageTitle: string
  children: React.ReactNode;
}

interface TabItemProps {
  children: React.ReactNode
  link: string
}

function TabItem({ link, children }: TabItemProps) {
  return (
    <div className={classNames(
        'flex items-center justify-center w-full min-w-40 transition-colors duration-300 py-2 px-3 md:p-1 rounded', {
          'bg-white font-medium' : isActiveLink(link),
          'text-gray-600' : !isActiveLink(link),
        }
      )}
    >
      <Link href={route(link)} className="text-center">
          {children}
      </Link>
    </div>
  )
}

interface TabElement {
  link: string
  children: React.ReactNode
}

interface TabMenuProps {
  links: TabElement[]
}

function TabMenu ({ links }: TabMenuProps) {
  return (
    <nav className="flex w-full gap-2 mb-6 bg-gray-300 rounded p-1 overflow-auto">
      {links.map((link, i) => (
        <TabItem
          key={i}
          link={link.link}
        >
          {link.children}
        </TabItem>
      ))}
    </nav>
  )
}

export default function ProductosLayout({ title, pageTitle, children }: ProductosLayoutProps) {
  const linksTabs = [
    {
      link: "productos",
      children: "Todos los productos"
    },
    {
      link: "productos.apartados",
      children: "Productos apartados"
    },
    {
      link: "productos.apartados",
      children: "otro mas"
    },
    {
      link: "productos.apartados",
      children: "Productos apartados"
    },
    {
      link: "productos.apartados",
      children: "otro mas"
    },
  ]

  return (
    <MainLayout title={title}>
      <main>
        <PageTitle>{pageTitle}</PageTitle>

        <TabMenu links={linksTabs} />

        <section>
          {children}
        </section>
      </main>
    </MainLayout>
  )
}
