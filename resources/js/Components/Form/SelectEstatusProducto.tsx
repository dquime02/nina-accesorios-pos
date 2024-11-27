import { ComponentProps } from "react";
import { usePage } from "@inertiajs/react";

import SelectInput from "./SelectInput";
import { EstatusProductoLista } from "@/types/productos";

interface SelectEstatusProductoProps extends ComponentProps<'select'> {
  error?: string;
}

export default function SelectEstatusProducto({ error, ...props }: SelectEstatusProductoProps) {
  const { estatus_productos } = usePage<{ estatus_productos: EstatusProductoLista[] }>().props
  const opcionesEstatus = estatus_productos.map(estatus => ({ value: estatus.id, label: estatus.nombre }))

  return (
      <SelectInput
        {...props}
        error={error}
        options={[
          { value: '', label: '--' },
          ...opcionesEstatus
        ]}
      />
  )
}
