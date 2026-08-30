import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from './app.state';

export const selectAppState = createFeatureSelector<AppState>('app');

export const selectResultados = createSelector(
  selectAppState,
  (state) => state.resultados
);

export const selectBuscando = createSelector(
  selectAppState,
  (state) => state.buscando
);

export const selectFavoritos = createSelector(
  selectAppState,
  (state) => state.favoritos
);

export const selectLeyendoAhora = createSelector(
  selectAppState,
  (state) => state.leyendoAhora
);
