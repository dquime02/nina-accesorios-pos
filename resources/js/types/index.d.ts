import { Config } from 'ziggy-js';

export interface User {
  id: number;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  nombre_completo: string;
  correo_electronico: string;
  deleted_at: string;
}

export interface Cliente {
  id: number;
  nombre: string;
  telefono: string;
  correo_electronico: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
}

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

export interface Estatus {
  id: number,
  nombre: string
}

export type EstatusProducto = Estatus

export type PaginatedData<T> = {
  data: T[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };

  meta: {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;

    links: {
      url: null | string;
      label: string;
      active: boolean;
    }[];
  };
};

export type PageProps<
  T extends Record<string, unknown> = Record<string, unknown>
> = T & {
  auth: {
    user: User;
  };
  flash: {
    success: string | null;
    error: string | null;
  };
  ziggy: Config & { location: string };
};
