# AI Coding Agent Instructions for `hpds-backend`

Welcome to the `hpds-backend` project! This document provides essential guidelines for AI coding agents to be productive and aligned with the project's architecture, workflows, and conventions.

## Project Overview

`hpds-backend` is an Express.js-based TypeScript backend application. It uses Prisma as the ORM for database interactions and follows a modular architecture with clear separation of concerns. Key components include:

- **Prisma** : Contains prisma schema and models in `prisma/models` folder.
- **Controllers**: Handle HTTP requests and responses (e.g., `src/controllers/`).
- **Services**: Contain business logic and interact with the database via Prisma (e.g., `src/services/`).
- **Middleware**: Implement reusable request/response processing logic (e.g., `src/middleware/`).
- **Routes**: Define API endpoints and map them to controllers (e.g., `src/routes/`).
- **Validators**: Validate incoming request data (e.g., `src/validators/`).
- **Utils**: Provide utility functions and error handling (e.g., `src/utils/`).

## Developer Workflows

### Building the Project

- Use `tsc` to compile TypeScript files. The configuration is defined in `tsconfig.json`.

### Running the Application

- Start the development server:
  ```bash
  npm run dev
  ```

### Testing

- This project uses Vitest for testing. Run tests with:
  ```bash
  npm test
  ```

### Seeding the Database

- Seed scripts are located in `scripts/`.
  - Development seed: `scripts/dev.seed.ts`
  - Production seed: `scripts/prod.seed.ts`

### Prisma Migrations

- Apply migrations using:
  ```bash
  npx prisma migrate dev
  ```

## Project-Specific Conventions

### Error Handling

- Use the `AppError` class from `src/utils/appError.ts` to handle errors consistently.
- Error codes are defined in `src/utils/errorCodes.ts`.

### Database Access

- Use Prisma Client for all database interactions. Example:
  ```typescript
  const prisma = new PrismaClient();
  prisma.user.findMany();
  ```

### File Naming

- Follow PascalCase for class files (e.g., `UserService` in `user.service.ts`).
- Use kebab-case for route files (e.g., `auth.route.ts`).

### Logging

- Use the `logger` utility from `src/config/logger.ts` for consistent logging.

## Integration Points

### External Dependencies

- **Prisma**: ORM for database interactions.
- **Express.js**: Web framework.
- **Vitest**: Testing framework.

### Cross-Component Communication

- Controllers call services for business logic.
- Services interact with the database via Prisma.
- Middleware is used for cross-cutting concerns like authentication and logging.

## Examples

### Creating a User

- Service: `UserService.createUser`
- Controller: `auth.controller.ts`
- Route: `auth.route.ts`

### Error Handling Example

```typescript
throw new AppError(ErrorCode.NOT_FOUND, true, 'User not found', undefined, 404);
```

## Important Instructions

### Instructions to follow

- Always ignore linting errors.
- Always look the model in `prisma/models` folder for every request.

---

If you have any questions or need clarification, feel free to ask!
