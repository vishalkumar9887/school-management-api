# School Management APIs (Node.js + Express + MySQL)

APIs to add schools and list schools sorted by proximity to a given location.

## Endpoints

### 1) Add School
- **Endpoint**: `POST /addSchool`
- **Body (JSON)**:
```json
{
  "name": "Green Valley High School",
  "address": "12 Park Street, City A",
  "latitude": 28.6139,
  "longitude": 77.2090
}
```
- **Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Green Valley High School",
    "address": "12 Park Street, City A",
    "latitude": 28.6139,
    "longitude": 77.209,
    "created_at": "2025-08-25T00:00:00.000Z",
    "updated_at": "2025-08-25T00:00:00.000Z"
  }
}
```

### 2) List Schools
- **Endpoint**: `GET /listSchools?lat=28.61&lng=77.20`
- **Response (200)**:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "Green Valley High School",
      "address": "12 Park Street, City A",
      "latitude": 28.6139,
      "longitude": 77.209,
      "created_at": "2025-08-25T00:00:00.000Z",
      "updated_at": "2025-08-25T00:00:00.000Z",
      "distance_km": 0.0
    }
  ]
}
```

## Setup (Local)
1. Install Node.js 18+ and MySQL 8+.
2. Create `.env` from `.env.example` and fill DB credentials.
3. Run DB schema:
   ```bash
   mysql -u root -p < schema.sql
   ```
4. Install deps and run:
   ```bash
   npm install
   npm run dev
   # or
   npm start
   ```
5. Test:
   - `POST http://localhost:8080/addSchool`
   - `GET  http://localhost:8080/listSchools?lat=28.6139&lng=77.2090`

## Deployment Tips
- **Railway / Render**: Create a MySQL database plugin/add-on. Set env vars (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`).
- **Health Check**: `/` returns `{ ok: true }`.
- Make sure to allow public ingress on the app and set `PORT` to the value provided by the platform.

## Validation
- Uses **zod** to validate inputs (non-empty strings and lat/lng ranges).

## Distance
- Uses Haversine formula (in JS) to compute distances and sorts ascending.

## Project Structure
```
src/
  app.js          # Express bootstrap
  db.js           # mysql2/promise pool
  routes/
    schools.js    # /addSchool and /listSchools
  utils/
    haversine.js  # distance function
schema.sql         # DB + table + seed
.env.example
```

## License
MIT
# school-management-api
