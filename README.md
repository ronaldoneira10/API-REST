# Coworking API

API REST desarrollada con Node.js, Express y MongoDB para la gestión de miembros, salas y reservas de un espacio coworking.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Morgan
- Cors

---

# Instalación

## 1. Clonar el proyecto

```bash
git clone <repositorio>
cd coworking-api
```

## 2. Instalar dependencias

```bash
npm install
```

## 3. Configurar variables de entorno

Crear un archivo `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/coworking
```

## 4. Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

---

# URL Base

```http
http://localhost:3000/api
```

---

# Endpoint de prueba

## GET /

Verifica si la API está funcionando correctamente.

### Response

```json
{
  "message": "API Coworking funcionando correctamente"
}
```

---

# MÓDULO DE MIEMBROS

## Crear miembro

### POST /api/members

### Request

```json
{
  "nombre": "Sebastian Morales",
  "email": "sebastian@gmail.com",
  "plan": "pro"
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc01",
  "nombre": "Sebastian Morales",
  "email": "sebastian@gmail.com",
  "plan": "pro",
  "activo": true,
  "createdAt": "2026-05-19T10:00:00.000Z",
  "updatedAt": "2026-05-19T10:00:00.000Z"
}
```

---

## Obtener todos los miembros

### GET /api/members

### Response

```json
[
  {
    "_id": "682b9f1a0f1b1d00123abc01",
    "nombre": "Sebastian Morales",
    "email": "sebastian@gmail.com",
    "plan": "pro",
    "activo": true
  }
]
```

---

## Obtener miembro por ID

### GET /api/members/:id

### Ejemplo

```http
GET /api/members/682b9f1a0f1b1d00123abc01
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc01",
  "nombre": "Sebastian Morales",
  "email": "sebastian@gmail.com",
  "plan": "pro",
  "activo": true
}
```

---

## Actualizar miembro

### PUT /api/members/:id

### Request

```json
{
  "plan": "enterprise"
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc01",
  "nombre": "Sebastian Morales",
  "email": "sebastian@gmail.com",
  "plan": "enterprise",
  "activo": true
}
```

---

## Eliminar miembro

### DELETE /api/members/:id

### Response

```json
{
  "message": "Member eliminado"
}
```

---

# MÓDULO DE SALAS

## Crear sala

### POST /api/rooms

### Request

```json
{
  "nombre": "Sala Premium",
  "capacidad": 12,
  "tipo": "meeting_room",
  "precioHora": 50
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc10",
  "nombre": "Sala Premium",
  "capacidad": 12,
  "tipo": "meeting_room",
  "precioHora": 50
}
```

---

## Obtener todas las salas

### GET /api/rooms

### Response

```json
[
  {
    "_id": "682b9f1a0f1b1d00123abc10",
    "nombre": "Sala Premium",
    "capacidad": 12,
    "tipo": "meeting_room",
    "precioHora": 50
  }
]
```

---

## Obtener sala por ID

### GET /api/rooms/:id

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc10",
  "nombre": "Sala Premium",
  "capacidad": 12,
  "tipo": "meeting_room",
  "precioHora": 50
}
```

---

## Actualizar sala

### PUT /api/rooms/:id

### Request

```json
{
  "precioHora": 70
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc10",
  "nombre": "Sala Premium",
  "capacidad": 12,
  "tipo": "meeting_room",
  "precioHora": 70
}
```

---

## Eliminar sala

### DELETE /api/rooms/:id

### Response

```json
{
  "message": "Room eliminada"
}
```

---

## Verificar disponibilidad de sala

### GET /api/rooms/:id/availability?date=2026-05-20

### Response disponible

```json
{
  "available": true
}
```

### Response no disponible

```json
{
  "available": false
}
```

---

# MÓDULO DE RESERVAS

## Crear reserva

### POST /api/bookings

### Request

```json
{
  "fechaInicio": "2026-05-20T08:00:00.000Z",
  "fechaFin": "2026-05-20T12:00:00.000Z",
  "estado": "confirmed",
  "notas": "Reserva para reunión empresarial",
  "member": "682b9f1a0f1b1d00123abc01",
  "room": "682b9f1a0f1b1d00123abc10"
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc50",
  "fechaInicio": "2026-05-20T08:00:00.000Z",
  "fechaFin": "2026-05-20T12:00:00.000Z",
  "estado": "confirmed",
  "notas": "Reserva para reunión empresarial",
  "member": "682b9f1a0f1b1d00123abc01",
  "room": "682b9f1a0f1b1d00123abc10",
  "costoTotal": 200
}
```

---

## Obtener todas las reservas

### GET /api/bookings

### Parámetros opcionales

| Parámetro | Descripción |
|---|---|
| status | Filtrar por estado |
| roomId | Filtrar por sala |

### Ejemplo

```http
GET /api/bookings?status=confirmed
```

### Response

```json
[
  {
    "_id": "682b9f1a0f1b1d00123abc50",
    "estado": "confirmed",
    "costoTotal": 200
  }
]
```

---

## Obtener reserva por ID

### GET /api/bookings/:id

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc50",
  "fechaInicio": "2026-05-20T08:00:00.000Z",
  "fechaFin": "2026-05-20T12:00:00.000Z",
  "estado": "confirmed",
  "costoTotal": 200
}
```

---

## Actualizar estado de reserva

### PATCH /api/bookings/:id/status

### Request

```json
{
  "estado": "cancelled"
}
```

### Response

```json
{
  "_id": "682b9f1a0f1b1d00123abc50",
  "estado": "cancelled"
}
```

---

# Estados disponibles para reservas

```txt
pending
confirmed
cancelled
```

---

# Tipos de salas

```txt
private
shared
meeting_room
```

---

# Planes de membresía

```txt
basic
pro
enterprise
```

---

# Posibles errores

## Error 404

```json
{
  "success": false,
  "message": "Ruta no encontrada"
}
```

## Error de conflicto de reserva

```json
{
  "message": "La sala ya está reservada en ese horario"
}
```

## Error interno del servidor

```json
{
  "message": "Error interno del servidor"
}
```

