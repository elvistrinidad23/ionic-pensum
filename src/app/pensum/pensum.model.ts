export interface Materia {
  codigo: string;
  nombre: string;
  creditos: number;
  prereq?: string;
  descripcion: string;
  area: AreaMateria;
}

export interface Cuatrimestre {
  numero: number;
  nombre: string;
  color: string;
  materias: Materia[];
  totalCreditos: number;
}

export type AreaMateria =
  | 'matematica'
  | 'programacion'
  | 'redes'
  | 'sistemas'
  | 'fisica'
  | 'humanidades'
  | 'empresa'
  | 'seguridad'
  | 'electiva';

export const AREA_LABELS: Record<AreaMateria, string> = {
  matematica:   'Matemática',
  programacion: 'Programación',
  redes:        'Redes',
  sistemas:     'Sistemas',
  fisica:       'Física',
  humanidades:  'Humanidades',
  empresa:      'Gestión',
  seguridad:    'Seguridad',
  electiva:     'Electiva',
};

export const AREA_COLORS: Record<AreaMateria, string> = {
  matematica:   'secondary',
  programacion: 'success',
  redes:        'warning',
  sistemas:     'tertiary',
  fisica:       'danger',
  humanidades:  'medium',
  empresa:      'primary',
  seguridad:    'danger',
  electiva:     'medium',
};
