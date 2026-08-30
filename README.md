# Proyecto Módulo 3 — App de biblioteca

Producto resultante de las guías prácticas del módulo: una **aplicación nativa
(Ionic + Capacitor + Angular)** que consume un **webservice Express** por HTTP.

## Estructura

```
├── server/   # Backend Express (webservice GET con filtrado por querystring)
└── app/      # Aplicación nativa Ionic + Angular + NgRx (Redux) + Capacitor
```

## 1. Backend Express (`server/`)

Webservice GET con filtrado por querystring: `/api/libros?q=<término>`.
Filtra por título, autor o género. Soporta también `categoria` y `autor`.

```bash
cd server
npm install
npm start        # corre en http://localhost:3000
npm test         # verifica el webservice con filtros
```

Probar con el navegador o curl:

```
http://localhost:3000/api/libros
http://localhost:3000/api/libros?q=quijote
http://localhost:3000/api/libros?categoria=romance
```

## 2. Aplicación nativa (`app/`)

```bash
cd app
npm install
npm start        # ng serve en http://localhost:4200
```

### Conexión por HTTP con Ngrok

El Service `src/app/services/libros.service.ts` es quien realiza la solicitud
HTTP al API (la responsabilidad NO está en los componentes). La URL base se
lee desde el `SettingsService` (almacenamiento persistente estilo
AppSettings). Por defecto apunta a `http://localhost:3000/api`.

Para probar desde un dispositivo real, expón el backend con Ngrok y copia la
URL en **Configuración → URL del API (Ngrok)**:

```bash
cd server
npm start
ngrok http 3000   # -> URL tipo https://xxxx-xx-xx-xx-xx.ngrok.io
```

En la app, ve a la pestaña **Configuración**, pega
`https://xxxx.ngrok.io/api` y pulsa **Guardar URL**.

### Características implementadas

- **Buscar (pestaña principal):** formulario (caja + botón) que llama al
  Service, hace el GET al Express y muestra los resultados filtrados.
- **Favoritos:** icono estrella en cada resultado para guardar/quitar; la
  pestaña **Favoritos** los lista reactivamente desde el Store de Redux.
- **Leer ahora:** botón en Favoritos que despacha una action de Redux; la
  pantalla principal muestra un listado **"Leyendo ahora"** que se actualiza
  reactivamente con `select` del Store.
- **Configuración:** lee el nombre de usuario persistido (AppSettings /
  Capacitor Storage con fallback a LocalStorage) y permite editarlo en
  `/editar-usuario`.

### Redux

- Actions: `src/app/store/app.actions.ts`
- Reducer: `src/app/store/app.reducer.ts`
- Selectors: `src/app/store/app.selectors.ts`
- Estado: `src/app/store/app.state.ts`

### Build nativo (Android)

```bash
cd app
npm run build
npx cap sync android
npx cap open android   # requerido: Android Studio / JDK
```

> Nota: la plataforma iOS requiere CocoaPods instalado en el sistema
> (`pod --version`); la plataforma Android y el build web están listos.
