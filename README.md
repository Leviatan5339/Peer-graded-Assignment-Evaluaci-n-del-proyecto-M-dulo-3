# Mis Destinos - NativeScript Modulo 3

Continuacion de los modulos 1 y 2 (plantilla `@nativescript/template-drawer-navigation-ng`).

## Que se agrego
1. **API Express** (`servidor/server.js`): `GET /api/destinos?q=texto` filtra por querystring.
2. **Listado con formulario de busqueda** (`src/app/explorar`): caja de texto + boton Buscar, resultados filtrados por la API.
3. **Variable de configuracion de la URL de ngrok**: `src/app/config.ts` (`CONFIG.apiUrl`). Tambien editable en Settings.
4. **Service de Angular que hace el HTTP** (`src/app/servicios/api-destinos.service.ts`, usa `Http.request` de `@nativescript/core`); los componentes solo lo llaman.
5. **Settings** (`src/app/settings`): lee el nombre de usuario persistente con `ApplicationSettings` (`ConfiguracionService`).
6. **Pantalla para editar el usuario** (`src/app/usuario`): guarda con `ApplicationSettings`.
7. **Icono de favorito** (estrella) en el listado de Explorar.
8. **Favoritos** listados en la seccion Favoritos (`src/app/favoritos`).
9. **"Leer ahora"** en Favoritos despacha la action `leerAhora` al store de Redux (NgRx, `src/app/state`).
10. **Pantalla principal** (`src/app/home`): lista de lo leido, actualizada reactivamente con `store.select(selectLeerAhora)`.

## Ejecutar la API
```
cd servidor
npm install
node server.js
```
Para exponerla: `ngrok http 3000` y pegar la URL en `src/app/config.ts` (o en Settings dentro de la app).

## Ejecutar la app
```
npm install
ns run android
```