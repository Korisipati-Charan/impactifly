# Training PDF Stack Mapping

The referenced PDF is a 30-day technical training schedule. The project now maps the charity system to its main topics:

| PDF topic | Project implementation |
| --- | --- |
| SQL and database fundamentals | H2 relational database, normalized entities, generated tables, aggregate SQL |
| JDBC fundamentals and CRUD | `JdbcTemplate` reporting repository plus JPA CRUD repositories |
| Spring Framework and DI | Controller -> service -> repository layers with constructor injection |
| Spring Boot | `server/pom.xml`, `application.yml`, embedded API runtime |
| REST APIs | Campaign, donation, donor, report, auth, and payout endpoints under `/api` |
| Spring Data JPA | Entities, repositories, relationships, sorting, pagination |
| Entity relationships | Campaign-to-donation, donor-to-donation, campaign-to-payout mappings |
| Query methods, sorting, pagination | Repository query methods and pageable controller parameters |
| Validation and exception handling | Bean Validation annotations and `GlobalExceptionHandler` |
| Swagger/OpenAPI | Springdoc dependency and `/swagger-ui.html` |
| Spring Security | JWT filter, password encoder, stateless security config |
| JWT and RBAC | Login endpoint, signed token, ADMIN/MANAGER access rules |
| HTML/CSS/JavaScript | React app markup, Tailwind styling, async API calls |
| React, JSX, props, state | Componentized Vite app |
| Lists, forms, validation, Axios, TanStack Query | Campaign/donation forms, Zod schemas, Axios client, query cache |
| React Router, protected routes, Zustand | Auth-protected app routes and persisted auth store |
| Full-stack integration | React client calls Spring Boot API with JWT headers |
