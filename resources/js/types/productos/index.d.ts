import { AllTimeStamps, Estatus } from '@/types'
import { Proveedor } from '@/types/proveedores'

export interface Producto extends AllTimeStamps {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
  sku?: string
  estatus: EstatusProducto
  categoria: CategoriaProducto
  proveedor: Proveedor
}

export interface ProductoIndex {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
  sku?: string
  estatus: EstatusProducto
  categoria: string
}

export interface CategoriaProducto extends AllTimeStamps {
  id: number
  nombre: string
  nombre_completo: string
  descripcion?: string
  categoria_padre_id?: number
  categoria_padre? : CategoriaProducto
}

export interface CategoriaProductoIndex {
  id: number
  nombre: string
  nombre_completo: string
  descripcion?: string
}

export interface CategoriasLista {
  id: number
  nombre_completo: string
}

export type EstatusProducto = Estatus
