import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { from } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { Libro } from '../models/libro.model';
import { SettingsService } from './settings.service';

export interface LibrosResponse {
  total: number;
  resultados: Libro[];
}

/**
 * Service de Angular responsable de realizar la solicitud HTTP al API de
 * Express (webservice GET con filtrado por querystring).
 *
 * La responsabilidad de conectarse por http al backend queda aquí, NO en los
 * componentes gráficos. La URL base (configurable vía Ngrok) se lee desde
 * SettingsService.
 */
@Injectable({ providedIn: 'root' })
export class LibrosService {
  constructor(
    private http: HttpClient,
    private settings: SettingsService
  ) {}

  /**
   * Realiza un GET al webservice de Express: /api/libros?q=<termino>
   * y devuelve la lista de libros que coinciden con el filtro.
   */
  buscar(termino: string): Observable<Libro[]> {
    return from(this.settings.obtenerApiUrl()).pipe(
      switchMap((base) => {
        const url = base.endsWith('/libros') ? base : `${base}/libros`;
        const params = termino.trim()
          ? new HttpParams().set('q', termino.trim())
          : null;
        return this.http
          .get<LibrosResponse>(url, { params: params ?? undefined })
          .pipe(map((r) => r.resultados));
      })
    );
  }
}
