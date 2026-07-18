# Impactifly Donation Management

Impactifly is a full-stack online donation and charity management system. The current application uses a Spring Boot API, an H2 relational database, JWT-based role access, and a Vite React operations dashboard for campaign, donation, donor, report, and payout workflows.

The repository also keeps the first dependency-free static prototype at the root for reference, but the maintained app lives in `server/` and `client/`.

## Architecture

```text
React/Vite client
  -> Axios API client with JWT bearer token
  -> Spring Boot REST API on /api
  -> Service layer with business rules
  -> Spring Data JPA repositories and JDBC reporting queries
  -> H2 in-memory database seeded at startup
```

### Backend

`server/` contains the Java API.

- `DonationManagementApplication` boots the Spring application.
- `config/` defines OpenAPI, seeded demo data, and Spring Security.
- `security/` handles JWT creation, validation, and request authentication.
- `domain/` contains JPA entities and enums for campaigns, donations, donors, payouts, users, roles, and payment metadata.
- `repository/` contains Spring Data JPA repositories plus `DonationReportJdbcRepository` for aggregate SQL reporting.
- `service/` contains application business logic for auth, campaigns, donations, donors, reports, and payouts.
- `web/` exposes REST controllers and DTOs.
- `exception/` centralizes API error responses.

Runtime defaults:

- API base URL: `http://localhost:18080/api`
- Swagger UI: `http://localhost:18080/swagger-ui.html`
- H2 console: `http://localhost:18080/h2-console`
- Database URL: `jdbc:h2:mem:impactifly;MODE=MySQL;DATABASE_TO_UPPER=false`

### Frontend

`client/` contains the Vite React app.

- `src/App.jsx` wires routes and the application shell.
- `src/api/http.js` configures Axios, the API base URL, and JWT authorization headers.
- `src/store/authStore.js` persists login state with Zustand.
- `src/pages/` contains dashboard, campaign, donation, donor, report, admin, and login views.
- `src/components/` contains reusable layout, route, message, metric, and campaign UI.
- `src/utils/format.js` contains shared display formatting helpers.

Frontend stack:

- React 18 with Vite
- React Router
- Axios
- TanStack Query
- React Hook Form and Zod
- Zustand
- Tailwind CSS

### Root Static Prototype

The root `index.html`, `styles.css`, and `app.js` files are an earlier no-build prototype. They are useful for design/history reference, not the primary runtime.

## Requirements

- Java 20 or newer
- Maven 3.9 or newer, or the bundled `maven/bin/mvn.cmd`
- Node.js and npm

The repo includes a local Maven distribution and `.m2` cache support for the Windows starter script.

## Install

Backend dependencies are resolved by Maven:

```bash
cd server
mvn dependency:resolve
```

Frontend dependencies:

```bash
cd client
npm install
```

On Windows, you can use the bundled Maven executable from the repo root:

```bat
maven\bin\mvn.cmd -f server\pom.xml dependency:resolve
```

## Run

### Fast Start On Windows

From the repository root:

```bat
run-impactifly.bat
```

This starts:

- Backend: `http://localhost:18080`
- Frontend: `http://127.0.0.1:5173`

### Run Backend

```bash
cd server
mvn spring-boot:run
```

With bundled Maven on Windows:

```bat
maven\bin\mvn.cmd -f server\pom.xml spring-boot:run
```

### Run Frontend

```bash
cd client
npm run dev
```

Open `http://127.0.0.1:5173` or `http://localhost:5173`.

If the API is not running at the default URL, set:

```bash
VITE_API_BASE_URL=http://localhost:18080/api
```

## Build

Backend package:

```bash
cd server
mvn clean package
```

Frontend production build:

```bash
cd client
npm run build
```

Preview the built frontend:

```bash
cd client
npm run preview
```

## Test And Quality Commands

Backend tests:

```bash
cd server
mvn test
```

Frontend lint:

```bash
cd client
npm run lint
```

The current client `package.json` defines `lint`, but it does not include a separate frontend test script.

## Configuration

Backend environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `IMPACTIFLY_SERVER_PORT` | `18080` | Spring Boot server port |
| `IMPACTIFLY_JWT_ISSUER` | `impactifly` | JWT issuer |
| `IMPACTIFLY_JWT_SECRET` | `dev-only-impactifly-signing-key-change-before-production` | JWT signing secret |
| `IMPACTIFLY_JWT_EXPIRES_MINUTES` | `240` | JWT lifetime |
| `IMPACTIFLY_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | CORS allow-list |

Frontend environment variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:18080/api` | API URL used by Axios |

## Demo Users

- Admin: `admin@impactifly.test` / `admin123`
- Manager: `manager@impactifly.test` / `manager123`

## Main API Areas

- `POST /api/auth/login`
- `/api/campaigns`
- `/api/donations`
- `/api/donors`
- `/api/reports/summary`
- `/api/admin/payouts`

Use Swagger UI at `http://localhost:18080/swagger-ui.html` for the complete generated API contract.

## Documentation Notes

- `docs/training-stack.md` maps the implementation to the Java, Spring, SQL, REST, security, and React training stack.
- `docs/skill-usage.md` records how the provided skills informed the implementation.
- `server/README.md` and `client/README.md` provide short module-specific notes.

## Token Optimization Guidance Applied

The README is intentionally consolidated and command-oriented so future agents and developers can load one stable reference instead of repeatedly reading scattered files. Details are grouped by runtime boundary, commands are explicit, and volatile local settings are isolated in the configuration section.
