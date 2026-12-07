# Nexora Backend

The Nexora backend is a [NestJS](https://nestjs.com) application that powers the Nexora Asset Intelligence Platform.

---

## Project Setup

```bash
npm install
```

## Running the Server

```bash
# Development (watch mode)
npm run start:dev

# Production
npm run start:prod
```

## Running Tests

```bash
# Unit tests
npm run test

# Unit tests with coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

---

## Response Format

Every successful response is wrapped by `ResponseTransformInterceptor`:

```json
{ "success": true, "data": { "id": "…", "email": "user@example.com" } }
```

List endpoints include pagination inside `data`:

```json
{
  "success": true,
  "data": { "items": [], "total": 0, "page": 1, "limit": 20, "totalPages": 0 }
}
```

Errors are shaped by `AllExceptionsFilter`:

```json
{
  "success": false,
  "statusCode": 404,
  "error": "Not Found",
  "message": "Asset ast-1 not found",
  "path": "/api/assets/ast-1",
  "timestamp": "2025-01-01T12:00:00.000Z"
}
```

---

## API Documentation

Swagger is available in non-production environments at:

```
http://localhost:6003/api/docs
```

---

## Migrations

```bash
# Generate a migration from entity changes
npm run migration:generate

# Run pending migrations
npm run migration:run

# Revert the last migration
npm run migration:revert

# Show migration status
npm run migration:show
```

---

## Testing Conventions

- Place test files next to the code they test: `user.service.ts` → `user.service.spec.ts`
- Use shared test utilities from `src/test/`
- Coverage thresholds enforced in CI: Lines 80%, Functions 80%, Branches 70%, Statements 80%

---

## Webhook Signatures

Outbound webhooks are signed with HMAC-SHA256. Verify the `X-Nexora-Signature` and `X-Nexora-Timestamp` headers on your endpoint.

---

## Environment Variables

See `.env.example` for the full list of supported variables.
