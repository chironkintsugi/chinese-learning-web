---
name: add-endpoint
description: Add or change a backend API endpoint end to end - contract, migration, NestJS module, tests and the client call. Use for any work on server routes, database tables or shared API schemas.
argument-hint: "[method and path, or purpose]"
---

# Add an endpoint

Endpoint: $ARGUMENTS

Follow the pattern of `server/src/auth/` and `server/test/auth.test.ts`.

1. **Contract.** Check `docs/backend/api.md`. Write the Zod schemas for request and response in `shared/`, with limits on every string and array.
2. **Data.** If tables change, follow `docs/backend/data-model.md`, create a Prisma migration, and read the generated SQL for locks and lost data.
3. **Server.** Controller: guard, validation, status code. Service: rules and transaction, filtered by the user id from the session. Rate limit if it can be guessed or is expensive. Under `/api/admin`: `@Staff(…)`, `ConfirmedGuard` for sensitive changes, `AuditService.write()` in the transaction, and a line in `ROUTES` of `server/test/admin.test.ts`.
4. **Tests over HTTP** with the test database: success, invalid input, signed out, another user's data (404), repeating the request, and two at once if it writes.
5. **Client.** One function in `src/api.ts`, or `src/admin/api.ts`, using the shared types. Handle offline, `401` and `5xx` without breaking the page. Translate error codes in `src/i18n/zh.ts`.
6. **Browser test:** answer the endpoint in `tests/e2e/fixtures.ts`, so web tests need no server.
7. **Documents:** update `docs/backend/api.md`, and the roadmap status when a milestone is complete.
8. Run `npm run check` and `npm run test:api`. Then ask yourself: what happens if this request is sent twice, by someone else, or with a huge body?
