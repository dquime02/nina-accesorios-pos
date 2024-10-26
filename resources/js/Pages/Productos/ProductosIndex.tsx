import ProductosLayout from "@/Layouts/ProductosLayout";
import TextInput from "@/Components/Form/TextInput";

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
                  <TextInput type="search" className="h-full rounded-l rounded-r-none min-w-96" />

                  <button className="bg-blue-600 px-4 py-2 rounded-r text-white font-medium text-sm min-w-24">Buscar</button>
                </div>
              </form>
            </search>

            <button className="border border-gray-300 px-4 py-2 rounded font-medium text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-800 min-w-24">Filtros</button>

            <button className="border border-gray-300 px-4 py-2 rounded font-medium text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-800 min-w-24">Configuraciones</button>
          </div>
          <div>
            <button className="bg-blue-600 text-sm px-4 py-2 rounded text-white font-medium">Agregar producto</button>
          </div>
        </div>

        <hr className="text-black mb-3" />

        <div className="flex">
          Mostrar:

          <div className="flex ml-4 gap-5">
            <div className="flex gap-1">
              <input type="radio" id="todos" name="estatus" />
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

      <table className="w-full mb-6">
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

      <footer className="flex p-4 justify-between">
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
