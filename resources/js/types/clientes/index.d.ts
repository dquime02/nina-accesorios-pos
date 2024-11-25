import { AllTimeStamps } from "@/types";
import { CorreoElectronico, CorreoElectronicoForm, Direccion, DireccionForm, Telefono, TelefonoForm } from "@/types/contactos"

export interface Cliente extends AllTimeStamps {
  id: number;
  nombre: string;
  apellido_paterno: string
  apellido_materno: string
  telefonos: TelefonoCliente[]
  correos_electronicos: CorreoElectronico[]
  direcciones: DireccionCliente[]
}

export interface ClienteIndex {
  id: number
  nombre: string
  nombre_completo: string
}

interface ClienteFormProps {
  nombre: string
  apellido_paterno: string
  apellido_materno: string
  telefonos: TelefonoForm[]
  correos_electronicos: CorreoElectronicoForm[]
  direcciones: DireccionForm[]
}

export type TelefonoCliente = Telefono
export type CorreoElectronicoCliente = CorreoElectronico
export type DireccionCliente = Direccion
