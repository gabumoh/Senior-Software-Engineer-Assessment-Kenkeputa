# 🍴 Restaurants API – Architecture & Scaling Design Doc

## 1. System Architecture

### Overview

The Restaurants API is designed as a **three-tier architecture**:

1. **Frontend (Client)**
   - Could be a web app (React Native + Expo mobile app).
   - Sends requests (HTTP/REST) to the backend.
   - Displays nearby restaurants, search results, and details.

2. **Backend (Node.js + Express + TypeScript)**  
   - Responsible for business logic, input validation, filtering, and pagination.
   - Provides REST API endpoints such as:
     - `GET /restaurants` -> Find restaurants near a location
   - Uses services and models for clean separation of concerns.  
   - Handles connection pooling to PostgreSQL via `pg`.

3. **Database (PostgreSQL with cube + earthdistance extensions)**  
   - Stores restaurant metadata (name, cuisine, price, hours, location).
   - Performs efficient geospatial queries using `earth_box` + `earth_distance`.
   - Seeded with initial restaurant data.

### Data Flow (Mermaid Diagram)

```mermaid
sequenceDiagram
    participant C as Client (Web/Mobile)
    participant A as REST API (Express)
    participant S as Service Layer
    participant D as PostgreSQL

    C->>A: HTTP Request (e.g., GET /restaurants)
    A->>S: Validate + Forward to Service
    S->>D: SQL Query (earth_distance, filters, pagination)
    D-->>S: Query Results
    S-->>A: Process + Format
    A-->>C: JSON Response
```

---

## 2. Scaling Plan

### Database Indexing

- Add indexes on `(latitude, longitude)` for fast geospatial filtering.
- Consider a **GiST index** if migrating to PostGIS for advanced queries.
- Index frequently filtered fields: `cuisine`, `price`.

### Caching

- Use **Redis** for:
  - Hot queries (e.g., "top 10 nearby restaurants").
  - Session storage if authentication is added.
- Cache results keyed by `(lat, lng, radius)` with short TTLs.

### API Design

- Support **pagination** (`page`, `limit`) to avoid returning huge datasets.
- Use query parameters for filters (`price`, `cuisine`, `openNow`).
- Plan for **GraphQL** if clients require flexible querying later.

### Monitoring & Observability

- **Logging** with Winston/Elastic Stack (structured JSON logs).
- **Metrics**: New Relic's Prometheus + Grafana dashboards (latency, query counts, cache hit rate).
- **Error Tracking**: Sentry or similar service.
- **Health checks**: `/health` endpoint to monitor DB + API connectivity.

---

## 3. Trade-offs

### Libraries & Approaches

- **PostgreSQL + earthdistance**  
  - Chosen for simplicity and good-enough radius queries without requiring full PostGIS.
  - Trade-off: not as powerful for polygons/complex geospatial features.

- **Node.js + Express + TypeScript**
  - Type safety reduces runtime errors, clearer contracts.
  - Express is lightweight and widely adopted.
  - Trade-off: more boilerplate compared to frameworks like NestJS.

- **Dockerized environment**
  - Makes onboarding and deployment reproducible.
  - Trade-off: some overhead on local machines (esp. macOS).

### Alternatives Considered

- **PostGIS** for richer geospatial queries. Deferred until feature set requires it.
- **NestJS** for structured backend. Chose Express for faster prototyping.
- **MongoDB with GeoJSON**. Not chosen since relational data + SQL queries fit better.

---

## 4. Extensibility

The system is designed to evolve with additional features:

- **Reviews & Ratings**  
  - New table `reviews (id, restaurant_id, user_id, rating, comment, created_at)`.
  - Join with restaurants to calculate average ratings.
  - Index on `restaurant_id`.

- **Authentication**  
  - Add JWT-based auth with Passport.js or Auth0.
  - `users` table with secure password hashing (bcrypt).
  - Middleware for protected routes.

- **Payments & Bookings**
  - Integrate Paystack or Stripe or PayPal SDKs.
  - `bookings` table linking users + restaurants + time slots.
  - Transactions handled with PostgreSQL.

- **Microservices** (future)
  - Break out features (auth, payments, search) into separate services.
  - Use message queue (e.g., Kafka, RabbitMQ, or AWS SQS) for async tasks.

---

## 📈 Summary

- **Current scope**: Location-based restaurant search with filters and pagination.
- **Scale-ready**: Indexed queries, caching, monitoring.
- **Trade-offs**: Simpler stack chosen for prototyping; room to upgrade later.
- **Extensible**: Reviews, auth, payments can be added with minimal schema/API changes.
