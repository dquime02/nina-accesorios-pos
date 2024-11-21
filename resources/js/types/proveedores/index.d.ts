import { AllTimeStamps } from "@/types"
import { CorreoElectronico, Direccion, Telefono } from "@/types/contactos"

export interface Proveedor extends AllTimeStamps {
  id: number
  nombre: string
  telefonos: TelefonoProveedor[]
  correos_electronicos: CorreoElectronico[]
  direcciones: DireccionProveedor[]
  paginas_web: PaginaWebProveedor[]
}

export interface ProveedorIndex {
  id: number
  nombre: string
}

export interface PaginaWebProveedor {
  id: number
  link: string
  descripcion?: string
  proveedor_id: number
}

export interface PaginaWebProveedorForm {
  id?: number | string
  link: string
  descripcion?: string
  proveedor_id?: number | string
}

export type TelefonoProveedor = Telefono
export type CorreoElectronicoProveedor = CorreoElectronico
export type DireccionProveedor = Direccion
