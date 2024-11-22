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

export interface Estatus {
  id: number,
  nombre: string
}

// Para manejar claves dinámicas como 'telefonos.0.telefono'
type FormErrors = {
  [key: string]: string;
};

export interface TimeStamps {
  created_at: Date
  updated_at: Date
}

export interface AllTimeStamps extends TimeStamps {
  deleted_at: Date
}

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
