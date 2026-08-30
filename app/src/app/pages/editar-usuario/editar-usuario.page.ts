import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-editar-usuario',
  templateUrl: './editar-usuario.page.html',
  styleUrls: ['./editar-usuario.page.scss']
})
export class EditarUsuarioPage {
  nombre = '';

  constructor(
    private settings: SettingsService,
    private router: Router
  ) {}

  async ionViewWillEnter() {
    this.nombre = await this.settings.obtenerNombreUsuario();
  }

  async guardar() {
    await this.settings.guardarNombreUsuario(this.nombre);
    this.router.navigate(['/tabs/configuracion']);
  }
}
