import { Component, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Libro } from '../../models/libro.model';
import { AppState } from '../../store/app.state';
import {
  selectResultados,
  selectBuscando,
  selectFavoritos,
  selectLeyendoAhora
} from '../../store/app.selectors';
import {
  cargarResultados,
  resultadosCargados,
  buscarError,
  agregarFavorito,
  quitarFavorito,
  leerAhora
} from '../../store/app.actions';
import { LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-principal',
  templateUrl: './principal.page.html',
  styleUrls: ['./principal.page.scss']
})
export class PrincipalPage implements OnDestroy {
  termino = '';
  error = '';

  libros$: Observable<Libro[]>;
  buscando$: Observable<boolean>;
  leyendoAhora$: Observable<Libro[]>;

  private favoritos: Libro[] = [];

  constructor(
    private store: Store<AppState>,
    private librosService: LibrosService
  ) {
    this.libros$ = this.store.select(selectResultados);
    this.buscando$ = this.store.select(selectBuscando);
    this.leyendoAhora$ = this.store.select(selectLeyendoAhora);
    this.store.select(selectFavoritos).subscribe((f) => (this.favoritos = f));
  }

  ngOnDestroy(): void {}

  buscar() {
    this.error = '';
    this.store.dispatch(cargarResultados({ termino: this.termino }));
    this.librosService.buscar(this.termino).subscribe({
      next: (libros) =>
        this.store.dispatch(resultadosCargados({ libros })),
      error: (e) => {
        this.store.dispatch(buscarError({ error: e }));
        this.error = 'No se pudo conectar con el API. Revisa la URL (Ngrok) en Configuración.';
      }
    });
  }

  esFavorito(libro: Libro): boolean {
    return this.favoritos.some((f) => f.id === libro.id);
  }

  toggleFavorito(libro: Libro) {
    if (this.esFavorito(libro)) {
      this.store.dispatch(quitarFavorito({ id: libro.id }));
    } else {
      this.store.dispatch(agregarFavorito({ libro }));
    }
  }

  leer(libro: Libro) {
    this.store.dispatch(leerAhora({ libro }));
  }
}
