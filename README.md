# Sistema Backend de Turnos y Reservas

API REST desarrollada con Node.js, Express, MongoDB Atlas y Mongoose para administrar servicios y reservas. También incluye vistas con Handlebars y actualizaciones en tiempo real con Socket.io.

## Instalación y ejecución

```bash
npm install
npm start
```

Para desarrollo puede usarse `npm run dev`. Antes de iniciar, crear `.env` desde `.env.example`:

```env
PORT=8080
NODE_ENV=development
MONGO_URI=tu_uri_de_mongodb_atlas
```

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/services` | Lista servicios con filtros, paginación y ordenamiento. |
| GET | `/api/services/:sid` | Obtiene un servicio por id. |
| POST | `/api/services` | Crea un servicio. |
| PUT | `/api/services/:sid` | Actualiza un servicio. |
| DELETE | `/api/services/:sid` | Elimina un servicio. |
| POST | `/api/bookings` | Crea una reserva sin servicios. |
| GET | `/api/bookings/:bid` | Obtiene una reserva y sus servicios completos. |
| POST | `/api/bookings/:bid/services/:sid` | Agrega un servicio a la reserva o incrementa su cantidad. |

## Consultas de servicios

`GET /api/services` acepta los parámetros opcionales `category`, `available`, `page`, `limit`, `sortBy` y `order`.

Ejemplos:

```text
GET /api/services?page=1
GET /api/services?category=salud
GET /api/services?available=true
GET /api/services?sortBy=price&order=asc
```

- **Paginación:** `page` comienza en 1 y `limit` indica cuántos servicios devuelve cada página (10 por defecto, máximo 100).
- **Filtros:** `category` coincide sin distinguir mayúsculas/minúsculas; `available` acepta `true` o `false`.
- **Ordenamiento:** `sortBy` acepta `name`, `description`, `duration`, `price`, `category` o `available`; `order` puede ser `asc` o `desc`.

La respuesta conserva los servicios y agrega la información de paginación:

```json
{
  "services": [],
  "pagination": {
    "total": 0,
    "page": 1,
    "limit": 10,
    "totalPages": 0,
    "hasPrevPage": false,
    "hasNextPage": false
  }
}
```

## Validaciones

Se usa **Zod** en una capa independiente (`src/schemas` y `src/middlewares`). Las validaciones se ejecutan antes de llegar a los services y devuelven HTTP 400 con mensajes claros.

Se validan la creación y actualización de servicios, la creación de reservas y los ids al agregar un servicio a una reserva. Las reservas almacenan únicamente referencias:

```json
{
  "services": [{ "service": "ObjectId", "quantity": 1 }]
}
```

## Populate de reservas

`GET /api/bookings/:bid` usa `populate("services.service")`. Por eso devuelve los datos de cliente, email, fecha, hora y estado de la reserva, junto con cada `quantity` y los datos completos del servicio referenciado.

Para asociar un servicio existente se usa `POST /api/bookings/:bid/services/:sid`. Si el servicio ya estaba asociado a la reserva, se incrementa su `quantity`; si no, se guarda como `{ service: ObjectId, quantity: 1 }`. La regla se implementa en la capa de servicios.

## Vistas y tiempo real

- `GET /views/services` muestra los servicios reales de MongoDB.
- `GET /views/availability` muestra los servicios disponibles, también consultados desde MongoDB.
- Al crear un servicio con `POST /api/services`, el servidor emite el evento Socket.io `servicesUpdated`. La vista de servicios lo escucha y agrega la nueva tarjeta sin recargar la página.

## Arquitectura

La arquitectura por capas se mantiene:

```text
Router → Controller → Service → Repository → DAO → Model → MongoDB
```

- **Routes:** define endpoints y middlewares de validación.
- **Controllers:** lee la solicitud y construye la respuesta HTTP.
- **Services:** contiene reglas de negocio, filtros y paginación.
- **Repositories:** coordina las consultas requeridas por el service.
- **DAO:** utiliza Mongoose para leer y escribir en MongoDB.
- **Models:** define los esquemas de Mongoose.
