import { AllTimeStamps } from "@/types";
import { CorreoElectronico, CorreoElectronicoForm, Direccion, DireccionForm, Telefono, TelefonoForm } from "@/types/contactos"

export interface Cliente extends AllTimeStamps {
  id: number;
  nombre: string;
  telefonos: TelefonoCliente[]
  correos_electronicos: CorreoElectronico[]
  direcciones: DireccionCliente[]
}

export interface ClienteIndex {
  id: number
  nombre: string
  nombre_completo: string
}

export type TelefonoCliente = Telefono
export type CorreoElectronicoCliente = CorreoElectronico
export type DireccionCliente = Direccion
