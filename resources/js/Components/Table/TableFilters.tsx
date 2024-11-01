import { ChevronDown, Filter, Plus, Settings } from "lucide-react";

import TextInput from "@/Components/Form/TextInput";
import PrimaryButton from "@/Components/Button/PrimaryButton";
import OutlineButton from "@/Components/Button/OutlineButton";
import { Estatus } from "@/types";

interface TableFiltersProps {
  titulo?: string
  estatus: Estatus[]
}

export default function TableFilters({ titulo, estatus }: TableFiltersProps) {
  return (
    <div className="p-4 pb-3 md:p-5 md:pb-3">
      <h2 className="text-xl font-semibold mb-6">{titulo}</h2>

      <div className="flex flex-col-reverse md:flex-row justify-between mb-3 gap-2 flex-wrap">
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

          <OutlineButton className="gap-2"><Filter size={18} /> Filtros <ChevronDown size={18} /></OutlineButton>

          <OutlineButton className="gap-2"><Settings size={18} /> Configuraciones</OutlineButton>
        </div>

        <PrimaryButton className="gap-2"><Plus size={18} /> Agregar producto</PrimaryButton>
      </div>

      <hr className="mb-3" />

      <div className="flex text-sm">
        <span className="hidden md:inline-block">Mostrar:</span>

        <div className="flex flex-wrap ml-0 md:ml-2 gap-5">
          <div className="flex gap-1">
            <input type="radio" id="todos" value={0} name="estatus" defaultChecked />
            <label htmlFor="todos">Todos</label>
          </div>

          {estatus.map(estatu => (
            <div key={estatu.id} className="flex gap-1">
              <input type="radio" id={estatu.nombre} value={estatu.id} name="estatus" />
              <label htmlFor={estatu.nombre}>{estatu.nombre}</label>
            </div>
          ))}
          {/* <div className="flex gap-1">
            <input type="radio" id="disponible" name="estatus" />
            <label htmlFor="disponible">Disponibles</label>
          </div>

          <div className="flex gap-1">
            <input type="radio" id="no-disponible" name="estatus" />
            <label htmlFor="no-disponible">No disponibles</label>
          </div> */}
        </div>
      </div>

    </div>
  )
}
