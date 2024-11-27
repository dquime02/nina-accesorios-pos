import { ComponentProps } from "react";
import { usePage } from "@inertiajs/react";

import SelectInput from "./SelectInput";
import { CategoriasLista } from "@/types/productos";

interface SelectCategoriasProductosProps extends ComponentProps<'select'> {
  error?: string;
}

export default function SelectCategoriasProductos({ error, ...props }: SelectCategoriasProductosProps) {
  const { categorias_productos } = usePage<{ categorias_productos: CategoriasLista[] }>().props
  const opcionesCategorias = categorias_productos.map(estatus => ({ value: estatus.id, label: estatus.nombre_completo }))

  return (
      <SelectInput
        {...props}
        error={error}
        options={[
          { value: '', label: '--' },
          ...opcionesCategorias
        ]}
      />
  )
}
