import { AllTimeStamps, Estatus, EstatusLista } from '@/types'
import { Proveedor } from '@/types/proveedores'

export interface Producto extends AllTimeStamps {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
  sku?: string
  foto?: string
  estatus: EstatusProducto
  categoria: CategoriaProducto
  proveedor?: Proveedor
}

export interface ProductoIndex {
  id: number,
  nombre: string
  costo: number
  precio?: number
  stock: number
  descripcion: string
  sku?: string
  foto?: string
  estatus: EstatusProductoLista
  categoria: CategoriasLista
}

export interface ProductoVenta {
  id: string
  nombre: string
  precio: string
  foto?: string
}

export interface ProductoForm {
  id?: number | string
  nombre: string
  costo: number | string
  precio: number | string
  descripcion: string
  stock: number | string
  codigo_barras?: string
  sku: string
  foto_file?: string
  estatus_id: number | string
  categoria_id: number | string
  proveedor_id: number | string

  _method?: string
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
export type EstatusProductoLista = EstatusLista
