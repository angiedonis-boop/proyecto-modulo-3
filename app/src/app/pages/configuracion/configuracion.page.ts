import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss']
})
export class ConfiguracionPage {
  nombreUsuario = '';
  apiUrl = '';
  mensaje = '';

  constructor(
    private settings: SettingsService,
    private router: Router
  ) {}

  async ionViewWillEnter() {
    this.nombreUsuario = await this.settings.obtenerNombreUsuario();
    this.apiUrl = await this.settings.obtenerApiUrl();
  }

  editarUsuario() {
    this.router.navigate(['/editar-usuario']);
  }

  async guardarApiUrl() {
    await this.settings.guardarApiUrl(this.apiUrl);
    this.mensaje = 'URL del API (Ngrok) actualizada correctamente.';
  }
}
