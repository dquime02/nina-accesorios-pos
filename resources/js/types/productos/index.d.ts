import { Estatus } from '@/types'

export interface Producto {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string,
  sku?: string
  estatus: EstatusProducto
  categoria: CategoriaProducto
}

export interface CategoriaProducto {
  id: number
  nombre: string
  nombre_completo: string
  descripcion?: string
  categoria_padre_id?: number
  categoria_padre? : CategoriaProducto
  created_at: Date
  updated_at: Date
  deleted_at: Date
}

export interface CategoriasLista {
  id: number
  nombre_completo: string
}

export type EstatusProducto = Estatus
