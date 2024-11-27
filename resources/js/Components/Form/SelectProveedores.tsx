import { ComponentProps } from "react";
import { usePage } from "@inertiajs/react";

import SelectInput from "./SelectInput";
import { ProveedoresLista } from "@/types/proveedores";

interface SelectProveedoresProps extends ComponentProps<'select'> {
  error?: string;
}

export default function SelectProveedores({ error, ...props}: SelectProveedoresProps) {
  const { proveedores } = usePage<{ proveedores: ProveedoresLista[] }>().props
  const opcionesProveedores = proveedores.map(estatus => ({ value: estatus.id, label: estatus.nombre }))

  return (
      <SelectInput
        {...props}
        error={error}
        options={[
          { value: '', label: '--' },
          ...opcionesProveedores
        ]}
      />
  )
}
