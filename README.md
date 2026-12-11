# API RESTful Mundial 2018

**Evidencia:** AA2-EV01 – Código fuente API RestFull y Scripts BD
**Aprendiz:** Carlos Andrés Díaz Vargas – Ficha 3654152
**Programa:** Desarrollo Backend con Node.js y MongoDB (SENA)

## 1. Necesidad y usuarios

Se necesita administrar la información del Mundial de Fútbol FIFA Rusia 2018 (equipos, jugadores y partidos) sin que las aplicaciones se conecten directamente a la base de datos. Esta API RESTful es el intermediario: recibe las solicitudes HTTP, valida los datos y ejecuta las operaciones CRUD en MongoDB.

**Usuarios / clientes objetivo:** aplicaciones web o móviles de consulta de resultados, periodistas y analistas deportivos, y administradores del sistema que registran y actualizan la información del torneo.

## 2. Tecnologías

Node.js, Express 5, MongoDB, Mongoose 9, Morgan, Nodemon (desarrollo) y Postman (pruebas).

## 3. Esquema de base de datos (`mundial2018`)

| Colección | Campos (tipo) | Validaciones |
|---|---|---|
| `teams` | `_id` (Number), `abbreviation` (String), `country` (String), `confederation` (String) | abreviatura de 3 letras en minúscula; confederación: AFC, CAF, CONCACAF, CONMEBOL, OFC o UEFA |
| `players` | `team` (String), `playerNumber` (Number), `position` (String), `playerName` (String), `birthDate` (Date), `shirtName` (String), `club` (String), `height` (Number), `weight` (Number) | todos obligatorios; posición: GK, CB, CM o CF; número 1–99; estatura 140–230; peso 40–150 |
| `matches` | `team1` (String), `team2` (String), `date` (Date) | todos obligatorios |

Decisiones: los jugadores van en una colección aparte para consultarlos directamente; números y fechas se guardan con su tipo para poder compararlos y ordenarlos; club y confederación se guardan como texto porque solo se necesita su nombre.

## 4. Estructura del proyecto

```
server.js              servidor Express + conexión a MongoDB
models/                esquemas Mongoose (Team, Player, Match)
controllers/           lógica CRUD (crudController genérico + playerController)
routes/                rutas de cada recurso
scripts/               script de creación de colecciones y datos de prueba
```

## 5. Instalación y ejecución

1. Tener MongoDB corriendo en `mongodb://localhost:27017`.
2. Crear la base y los datos de prueba: abrir `scripts/mundial2018.mongodb.js` en VS Code (extensión MongoDB) o en mongosh y ejecutarlo. Crea las colecciones `players`, `teams` y `matches` con los datos de Colombia y Japón (46 jugadores, 2 equipos) y ejecuta las consultas del taller. **Ejecutarlo una sola vez**, porque volver a correrlo duplica los datos.
3. Instalar dependencias: `npm install`
4. Iniciar la API: `npm run dev` (con Nodemon) o `npm start`
5. La API queda en `http://localhost:3000`

## 6. Endpoints

URL base: `http://localhost:3000/api`

### Jugadores `/api/players`

| Método | Ruta | Parámetros | Respuesta |
|---|---|---|---|
| GET | `/api/players` | Query opcional: `team` (ej. `?team=Japan`), `position`, `maxHeight` (ej. `?maxHeight=170` → estatura menor a 170) | 200: arreglo de jugadores |
| GET | `/api/players/tallest` | — | 200: el o los jugadores con mayor estatura |
| GET | `/api/players/:id` | `id` (ObjectId) en la URL | 200: jugador · 404: no encontrado · 400: id inválido |
| POST | `/api/players` | Body JSON con todos los campos del jugador | 201: `{ mensaje, data }` · 400: datos inválidos |
| PUT | `/api/players/:id` | `id` en la URL + body JSON con los campos a cambiar | 200: `{ mensaje, data }` actualizado · 404 · 400 |
| DELETE | `/api/players/:id` | `id` en la URL | 200: `{ mensaje, data }` eliminado · 404 |

Ejemplo de body (POST):
```json
{
  "team": "Colombia",
  "playerNumber": 24,
  "position": "CF",
  "playerName": "DIAZ Luis",
  "birthDate": "1997-01-13",
  "shirtName": "L. DIAZ",
  "club": "FC Porto (POR)",
  "height": 180,
  "weight": 65
}
```

### Equipos `/api/teams`

| Método | Ruta | Parámetros | Respuesta |
|---|---|---|---|
| GET | `/api/teams` | Query opcional: `confederation`, `country` | 200: arreglo de equipos |
| GET | `/api/teams/:id` | `id` numérico (ej. 5) | 200 · 404 |
| POST | `/api/teams` | Body: `{ "_id": 7, "abbreviation": "eng", "country": "England", "confederation": "UEFA" }` | 201 · 400 · 409 si el id ya existe |
| PUT | `/api/teams/:id` | `id` + body con campos a cambiar | 200 · 404 · 400 |
| DELETE | `/api/teams/:id` | `id` | 200 · 404 |

### Partidos `/api/matches`

| Método | Ruta | Parámetros | Respuesta |
|---|---|---|---|
| GET | `/api/matches` | Query opcional: `team1`, `team2` | 200: arreglo de partidos |
| GET | `/api/matches/:id` | `id` (ObjectId) | 200 · 404 |
| POST | `/api/matches` | Body: `{ "team1": "Colombia", "team2": "England", "date": "2018-08-20T18:00:00.000Z" }` | 201 · 400 |
| PUT | `/api/matches/:id` | `id` + body, ej. `{ "date": "2018-07-26T19:30:00.000Z" }` | 200 · 404 · 400 |
| DELETE | `/api/matches/:id` | `id` | 200 · 404 |

Formato de error: `{ "mensaje": "Datos inválidos", "detalle": "..." }`.

## 7. Pruebas con Postman

1. `GET http://localhost:3000/api/players?team=Japan` → 23 jugadores.
2. `GET http://localhost:3000/api/players?maxHeight=170` → 3 jugadores.
3. `GET http://localhost:3000/api/players/tallest` → MINA Yerry (194).
4. `POST http://localhost:3000/api/matches` con body JSON → 201 "Partido registrado".
5. `PUT` y `DELETE` sobre el `_id` devuelto en el paso anterior.

### Colección de Postman

En `postman/API_Mundial_2018.postman_collection.json` están todas las pruebas, organizadas en Equipos, Jugadores y Partidos. Para usarla:

1. En Postman: **Import** → seleccionar el archivo.
2. Arrancar la API con `npm run dev`.
3. Ejecutar las peticiones. En PUT y DELETE, reemplazar `:id` por el `_id` que devuelve el POST.
