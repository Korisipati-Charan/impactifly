# Best Practices - Impactifly

## Backend (Java / Spring Boot)
- **Spring Boot 3.0.5 + Java 20/25**: Leverage standard Spring Security JWT filters and JPA repositories.
- **REST API Contracts**: Ensure DTOs separate domain entities from presentation layers.
- **Database Access**: H2 in-memory DB for local development (`jdbc:h2:mem:impactifly`), with JPA and JDBC repositories.

## Performance & Optimization
- **Token Optimization & Context Management**: Follow structural prompt caching and concise reasoning formats when operating agent workflows.
- **Security Guardrails**: Enforce endpoint authentication, CORS origin restrictions (`IMPACTIFLY_ALLOWED_ORIGINS`), and sanitized inputs.
