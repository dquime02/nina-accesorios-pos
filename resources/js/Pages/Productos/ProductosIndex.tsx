import ProductosLayout from "@/Layouts/ProductosLayout";
import TextInput from "@/Components/Form/TextInput";
import PrimaryButton from "@/Components/Button/PrimaryButton";
import OutlineButton from "@/Components/Button/OutlineButton";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Filter, Plus, Settings } from "lucide-react";
import SelectInput from "@/Components/Form/SelectInput";

function ProductosIndex() {
  return (
    <section className="bg-white border rounded">
      <div className="p-4 pb-3 md:p-5 md:pb-3">
        <h2 className="text-xl font-semibold mb-6">Todos los productos</h2>

        <div className="flex flex-col md:flex-row justify-between mb-3 gap-2 flex-wrap">
          <PrimaryButton className="flex md:hidden gap-2 items-center justify-center w-full"><Plus size={18} /> Agregar producto</PrimaryButton>

          <div className="flex flex-col md:flex-row gap-2 md:gap-4">
            <search>
              <form className="flex">
                <TextInput
                  type="search"
                  className="h-full rounded-r-none w-full md:min-w-96"
                  placeholder="Buscar..."
                />

                <PrimaryButton className="rounded-l-none">Buscar</PrimaryButton>
              </form>
            </search>

            <OutlineButton className="flex gap-2 items-center justify-center"><Filter size={18} /> Filtros <ChevronDown size={18} /></OutlineButton>

            <OutlineButton className="flex gap-2 items-center justify-center"><Settings size={18} /> Configuraciones</OutlineButton>
          </div>

          <PrimaryButton className="hidden md:flex gap-2 items-center"><Plus size={18} /> Agregar producto</PrimaryButton>
        </div>

        <hr className="mb-3" />

        <div className="flex text-sm">
          <span className="hidden md:inline-block">Mostrar:</span>

          <div className="flex flex-wrap ml-0 md:ml-2 gap-5">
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

      <div className="w-full">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="p-2 border-t border-b text-left bg-gray-100">Nombre</th>
                <th className="p-2 border-t border-b text-left bg-gray-100">Costo</th>
                <th className="p-2 border-t border-b text-left bg-gray-100">Precio</th>
                <th className="p-2 border-t border-b text-left bg-gray-100">Stock</th>
                <th className="p-2 border-t border-b text-left bg-gray-100">Descripcion</th>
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
        </div>

        <footer className="flex flex-col md:flex-row p-3 md:p-5 justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            Mostrando
            <div className="max-w-20">
              <SelectInput options={[{value: '10', label: '10'}, {value: '20', label: '20'}]} />
            </div>
            por página
          </div>

          <div className="flex gap-2 flex-col md:flex">
            <div className="flex items-center justify-center gap-1">
              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.firstPage()}
                  // disabled={!tabla.getCanPreviousPage()}
              >
                  <ChevronsLeft size={18} />
              </button>

              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.previousPage()}
                  // disabled={!tabla.getCanPreviousPage()}
              >
                  <ChevronLeft size={18} />
              </button>

              <button
                  className={`border rounded p-1`}
                  // onClick={() => tabla.nextPage()}
                  // disabled={!tabla.getCanNextPage()}
              >
                  <ChevronRight size={18} />
              </button>

              <button
                  className={`border rounded p-1 `}
                  // onClick={() => tabla.lastPage()}
                  // disabled={!tabla.getCanNextPage()}
              >
                  <ChevronsRight size={18} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                  <div>Página</div>

                  <strong>
                    1 de 10
                      {/* {tabla.getState().pagination.pageIndex + 1} de{' '}
                      {tabla.getPageCount().toLocaleString()} */}
                  </strong>
              </span>

              <span className="flex flex-col md:flex-row items-center gap-1">
                  | Ir a la página:
                  <TextInput
                      type="number"
                      // defaultValue={tabla.getState().pagination.pageIndex + 1}
                      // onChange={e => {
                      //     const page = e.target.value ? Number(e.target.value) - 1 : 0
                      //     tabla.setPageIndex(page)
                      // }}
                      className="border p-1 rounded max-w-16"
                  />
              </span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}

ProductosIndex.layout = (page: React.ReactNode) => (
  <ProductosLayout title="Productos" pageTitle="Productos" children={page} />
);

export default ProductosIndex;
