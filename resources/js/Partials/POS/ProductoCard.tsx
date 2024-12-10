import { ProductoVenta } from "@/types/productos"
import { urlImagen } from "@/utils"

interface ProductoCardProps {
  producto: ProductoVenta
}

export default function ProductoCard({ producto }: ProductoCardProps) {
  return (
    <div
      role="button"
      className="select-none cursor-pointer transition-shadow overflow-hidden rounded-2xl bg-white shadow hover:shadow-lg w-60"
    >
      <img src={urlImagen(producto.foto)} alt={producto.nombre} className="object-cover aspect-square" />
      <div className="flex pb-3 px-3 text-sm mt-3">
        <p className="flex-grow truncate mr-1">{producto.nombre}</p>
        <p className="nowrap font-semibold">${producto.precio}</p>
      </div>
    </div>
  )
}
