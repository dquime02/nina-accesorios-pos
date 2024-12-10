import { usePage } from "@inertiajs/react";

import MainLayout from "@/Layouts/MainLayout";
import { ProductoVenta } from "@/types/productos";
import ProductoCard from "@/Partials/POS/ProductoCard";
import SearchbarProductos from "@/Partials/POS/SearchbarProductos";
import Carrito from "@/Partials/POS/Carrito";

function POSIndex() {
  const { productos } = usePage<{ productos: ProductoVenta[] }>().props

  return (
    <main>
      <div className="flex">
        <div className="flex-grow">
          <SearchbarProductos />

          <div className="flex flex-wrap gap-4 px-1">
            {productos.map(producto => (
              <ProductoCard producto={producto} />
            ))}
          </div>
        </div>

        <Carrito />
      </div>
    </main>
  )
}

POSIndex.layout = (page: React.ReactNode) => (
  <MainLayout title="Punto de venta" children={page} />
);

export default POSIndex;
