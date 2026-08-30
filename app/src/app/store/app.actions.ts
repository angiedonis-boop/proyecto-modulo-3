import { createAction, props } from '@ngrx/store';
import { Libro } from '../models/libro.model';

export const cargarResultados = createAction(
  '[Busqueda] Cargar resultados',
  props<{ termino: string }>()
);

export const resultadosCargados = createAction(
  '[Busqueda] Resultados cargados',
  props<{ libros: Libro[] }>()
);

export const buscarError = createAction(
  '[Busqueda] Error al buscar',
  props<{ error: any }>()
);

export const limpiarResultados = createAction('[Busqueda] Limpiar');

export const agregarFavorito = createAction(
  '[Favoritos] Agregar',
  props<{ libro: Libro }>()
);

export const quitarFavorito = createAction(
  '[Favoritos] Quitar',
  props<{ id: number }>()
);

export const leerAhora = createAction(
  '[Lectura] Leer ahora',
  props<{ libro: Libro }>()
);
