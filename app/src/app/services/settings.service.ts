import { Injectable } from '@angular/core';
import { Storage } from '@capacitor/storage';

/**
 * Servicio de configuración con persistencia local (estilo "AppSettings").
 *
 * Utiliza el plugin nativo de Capacitor `@capacitor/storage` como almacenamiento
 * persistente, y cae a `localStorage` cuando se ejecuta en el navegador (web),
 * para que también funcione con `ng serve`.
 *
 * Aquí se persiste tanto el nombre de usuario como la URL base del API (Ngrok).
 */
@Injectable({ providedIn: 'root' })
export class SettingsService {
  private static readonly USER_KEY = 'nombre_usuario';
  private static readonly API_URL_KEY = 'api_url';

  private apiUrlFallback = 'http://localhost:3000/api';

  async obtenerNombreUsuario(): Promise<string> {
    const { value } = await Storage.get({ key: SettingsService.USER_KEY });
    return value ?? '';
  }

  async guardarNombreUsuario(nombre: string): Promise<void> {
    await Storage.set({ key: SettingsService.USER_KEY, value: nombre });
  }

  async obtenerApiUrl(): Promise<string> {
    const { value } = await Storage.get({ key: SettingsService.API_URL_KEY });
    return value && value.length ? value : this.apiUrlFallback;
  }

  async guardarApiUrl(url: string): Promise<void> {
    await Storage.set({ key: SettingsService.API_URL_KEY, value: url });
  }
}
