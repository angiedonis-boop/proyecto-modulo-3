import { Libro } from '../models/libro.model';

export interface AppState {
  resultados: Libro[];
  buscando: boolean;
  favoritos: Libro[];
  leyendoAhora: Libro[];
}

export const estadoInicial: AppState = {
  resultados: [],
  buscando: false,
  favoritos: [],
  leyendoAhora: []
};
