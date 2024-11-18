import { Estatus } from '@/types'

export interface Producto {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string,
  estatus_producto: EstatusProducto
  categoria_producto: CategoriaProducto
}

export interface CategoriaProducto {
  id: number
  nombre: string
  descripcion?: string
  categoria_producto_padre_id?: number
  categoria_producto_padre? : CategoriaProducto
}

export type EstatusProducto = Estatus
