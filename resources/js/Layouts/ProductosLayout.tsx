import MainLayout from "@/Layouts/MainLayout";
import PageTitle from "@/Components/Title/PageTitle";
import { Link } from "@inertiajs/react";
import classNames from "classnames";
import { isActive } from "@/utils";

interface ProductosLayoutProps {
  title?: string;
  pageTitle: string
  children: React.ReactNode;
}

export default function ProductosLayout({ title, pageTitle, children }: ProductosLayoutProps) {
  return (
    <MainLayout title={title}>
      <main>
        <PageTitle>{pageTitle}</PageTitle>

        <section className="grid w-full grid-cols-2 mb-6">
          <Link href={route('productos')}>
            <button
              className={classNames({
                'bg-gray-500': true
              })}
            >Todos los productos</button></Link>

          <Link href={route('productos.apartados')}><button>Productos apartados</button></Link>
        </section>

        <section>
          {children}
        </section>
      </main>
    </MainLayout>
  )
}
