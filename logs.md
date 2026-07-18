# Execution Logs - Impactifly

## Activity Log

### [2026-07-17]
- **Skills Inspection**: Evaluated `.skill` packages in `C:\Users\charan\Desktop\Skills.md`.
- **Framework Upgrade**:
  - Upgraded Spring Boot parent version from `3.0.5` to `3.3.5` in `pom.xml`.
  - Upgraded Java bytecode target from `20` to `21` in `pom.xml`.
  - Upgraded Springdoc OpenAPI version from `2.1.0` to `2.6.0` in `pom.xml`.
- **Database & H2 Stability Optimizations**:
  - Modified `application.yml` datasource configuration to use pure H2 configuration `jdbc:h2:mem:impactifly;DB_CLOSE_DELAY=-1`.
  - Removed `orphanRemoval = true` from `@OneToMany` mappings in `Donor.java` and `Campaign.java`.
- **Validation Improvements**:
  - Removed strict `@Future` constraint from the `endDate` field in `CampaignRequest.java` to allow creating campaigns that end today or historical campaigns, improving server robustness.
- **Frontend Form UX Upgrades**:
  - Added real-time Zod and react-hook-form validation error displays under inputs in both `CampaignsPage.jsx` and `DonationsPage.jsx`. This prevents silent form submission blocks and gives the user clear feedback on validation failures.
- **Backend Build & Verification**:
  - Ran clean compilation: `mvn clean compile` completed successfully under Java `25.0.2`.
  - Ran automated tests: `mvn test` executed and completed successfully.

### [2026-07-18]
- **Skills Integration**: Unpacked and applied skills from `C:\Users\charan\Desktop\Skills.md` (`code-humanizer`, `security-guardrails`, `token-optimization`, `data-redundancy`).
- **Dockerization**:
  - Created `server/Dockerfile` using multi-stage build (`maven:3.9.6-eclipse-temurin-21-alpine` -> `eclipse-temurin:21-jre-alpine`).
  - Created `client/Dockerfile` using multi-stage build (`node:20-alpine` -> `nginx:1.25-alpine`).
  - Created `client/nginx.conf` for SPA routing and reverse proxying `/api/` requests to `server:18080`.
  - Created root `docker-compose.yml` orchestrating `server` and `client` services with health checks.
  - Created unified root `Dockerfile` using JRE + Nginx + Supervisor for single-container cloud deployments.
  - Added `.dockerignore` to optimize build context and build speed.
- **Vercel Deployment Setup**:
  - Created `vercel.json` and `client/vercel.json` configured for Vite build and `/api/*` rewrites.
  - Added `.vercelignore` to exclude server source code and archives from Vercel deployment uploads.
- **Runnability & DX Enhancements**:
  - Updated `client/vite.config.js` with dev proxy forwarding `/api` calls to `http://localhost:18080`.
  - Updated `client/src/api/http.js` `baseURL` default to `/api`.
  - Updated `SecurityConfig.java` to support wildcard and pattern CORS origins with credentials safely.
- **Verification**:
  - Verified backend test compilation (`mvn test`) -> Build Success.
  - Verified frontend build (`npm run build`) -> Build Success.

