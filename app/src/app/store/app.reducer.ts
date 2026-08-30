import { createReducer, on, Action } from '@ngrx/store';
import { AppState, estadoInicial } from './app.state';
import {
  cargarResultados,
  resultadosCargados,
  buscarError,
  limpiarResultados,
  agregarFavorito,
  quitarFavorito,
  leerAhora
} from './app.actions';

const _appReducer = createReducer(
  estadoInicial,

  on(cargarResultados, (state) => ({
    ...state,
    buscando: true
  })),

  on(resultadosCargados, (state, { libros }) => ({
    ...state,
    resultados: libros,
    buscando: false
  })),

  on(buscarError, (state) => ({
    ...state,
    resultados: [],
    buscando: false
  })),

  on(limpiarResultados, (state) => ({
    ...state,
    resultados: []
  })),

  on(agregarFavorito, (state, { libro }) => {
    const existe = state.favoritos.some((f) => f.id === libro.id);
    return existe
      ? state
      : { ...state, favoritos: [...state.favoritos, libro] };
  }),

  on(quitarFavorito, (state, { id }) => ({
    ...state,
    favoritos: state.favoritos.filter((f) => f.id !== id)
  })),

  on(leerAhora, (state, { libro }) => {
    const existe = state.leyendoAhora.some((l) => l.id === libro.id);
    return existe
      ? state
      : { ...state, leyendoAhora: [...state.leyendoAhora, libro] };
  })
);

export function appReducer(state: AppState | undefined, action: Action) {
  return _appReducer(state, action);
}
