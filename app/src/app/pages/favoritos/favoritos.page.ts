import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Libro } from '../../models/libro.model';
import { AppState } from '../../store/app.state';
import { selectFavoritos } from '../../store/app.selectors';
import { quitarFavorito, leerAhora } from '../../store/app.actions';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss']
})
export class FavoritosPage {
  favoritos$: Observable<Libro[]>;

  constructor(private store: Store<AppState>) {
    this.favoritos$ = this.store.select(selectFavoritos);
  }

  quitar(libro: Libro) {
    this.store.dispatch(quitarFavorito({ id: libro.id }));
  }

  leer(libro: Libro) {
    this.store.dispatch(leerAhora({ libro }));
  }
}
