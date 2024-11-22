import { AllTimeStamps } from "@/types"

export interface Telefono extends AllTimeStamps {
  id: number
  numero: string
}

export interface CorreoElectronico extends AllTimeStamps {
  id: number
  correo_electronico: string
}

export interface Direccion extends AllTimeStamps {
  id: number
  calle: string
  colonia?: string
  codigo_postal?: string
  ciudad?: string
  estado?: string
  ubicacion?: string
}

export interface TelefonoForm {
  id?: number | string
  numero: string
}

export interface CorreoElectronicoForm {
  id?: number | string
  correo_electronico: string
}

export interface DireccionForm {
  id?: number | string
  calle: string
  colonia?: string
  codigo_postal?: string
  ciudad?: string
  estado?: string
  ubicacion?: string
}
