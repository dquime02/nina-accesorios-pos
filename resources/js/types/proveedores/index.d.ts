import { AllTimeStamps } from "@/types"
import { CorreoElectronico, CorreoElectronicoForm, Direccion, DireccionForm, Telefono, TelefonoForm } from "@/types/contactos"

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

export interface ProveedoresLista {
  id: number
  nombre: string
}

export interface PaginaWebProveedor {
  id: number
  url: string
  descripcion?: string
  proveedor_id: number
}

interface ProveedorFormProps {
  nombre: string
  telefonos: TelefonoForm[]
  correos_electronicos: CorreoElectronicoForm[]
  direcciones: DireccionForm[]
  paginas_web: PaginaWebProveedorForm[]
}

export interface PaginaWebProveedorForm {
  id?: number | string
  url: string
  descripcion?: string
}

export type TelefonoProveedor = Telefono
export type CorreoElectronicoProveedor = CorreoElectronico
export type DireccionProveedor = Direccion
