import { ChevronDown, Filter, Plus, Settings } from "lucide-react";

import TextInput from "@/Components/Form/TextInput";
import PrimaryButton from "@/Components/Button/PrimaryButton";
import OutlineButton from "@/Components/Button/OutlineButton";

export default function TableFilters() {
  return (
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
  )
}
