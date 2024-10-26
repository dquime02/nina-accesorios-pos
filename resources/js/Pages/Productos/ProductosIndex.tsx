import ProductosLayout from "@/Layouts/ProductosLayout";
import TextInput from "@/Components/Form/TextInput";
import PrimaryButton from "@/Components/Button/PrimaryButton";
import OutlineButton from "@/Components/Button/OutlineButton";
import { ChevronDown, Filter, Plus, Settings } from "lucide-react";

function ProductosIndex() {
  return (
    <section className="bg-white border rounded">
      <div className="p-5 pb-3">
        <h2 className="text-xl font-semibold mb-6">Todos los productos</h2>

        <div className="flex justify-between mb-3">
          <div className="flex gap-4">
            <search>
              <form>
                <div className="flex">
                  <TextInput
                    type="search"
                    className="h-full rounded-r-none min-w-96"
                    placeholder="Buscar..."
                  />

                  <PrimaryButton className="rounded-l-none">Buscar</PrimaryButton>
                </div>
              </form>
            </search>

            <OutlineButton className="flex gap-2 items-center"><Filter size={18} /> Filtros <ChevronDown size={18} /></OutlineButton>

            <OutlineButton className="flex gap-2 items-center"><Settings size={18} /> Configuraciones</OutlineButton>
          </div>
          <div>
            <PrimaryButton className="flex gap-2 items-center"><Plus size={18} /> Agregar producto</PrimaryButton>
          </div>
        </div>

        <hr className="text-black mb-3" />

        <div className="flex">
          Mostrar:

          <div className="flex ml-4 gap-5">
            <div className="flex gap-1">
              <input type="radio" id="todos" name="estatus" checked />
              <label htmlFor="todos">Todos</label>
            </div>

            <div className="flex gap-1">
              <input type="radio" id="disponible" name="estatus" />
              <label htmlFor="disponible">Disponibles</label>
            </div>

            <div className="flex gap-1">
              <input type="radio" id="no-disponible" name="estatus" />
              <label htmlFor="no-disponible">No disponibles</label>
            </div>
          </div>
        </div>

      </div>

      <table className="w-full mb-5">
        <thead>
          <tr>
            <th className="p-2 border-t border-b">Nombre</th>
            <th className="p-2 border-t border-b">Costo</th>
            <th className="p-2 border-t border-b">Precio</th>
            <th className="p-2 border-t border-b">Stock</th>
            <th className="p-2 border-t border-b">Descripcion</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2 border-t border-b">Nombre</td>
            <td className="p-2 border-t border-b">Costo</td>
            <td className="p-2 border-t border-b">Precio</td>
            <td className="p-2 border-t border-b">Stock</td>
            <td className="p-2 border-t border-b">Descripcion</td>
          </tr>
          <tr>
            <td className="p-2 border-t border-b">Nombre</td>
            <td className="p-2 border-t border-b">Costo</td>
            <td className="p-2 border-t border-b">Precio</td>
            <td className="p-2 border-t border-b">Stock</td>
            <td className="p-2 border-t border-b">Descripcion</td>
          </tr>
        </tbody>
      </table>

      <footer className="flex p-5 pt-0 justify-between">
        <div>
          Mostrando 10 por página
        </div>
        <div>
          flechas
        </div>
      </footer>
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
