---
name: nest-rules
description: Conventions and architectural rules for NestJS 10+ backend projects — module-first structure, dependency injection via constructor, thin controllers and thick services, DTO validation with class-validator, global ResponseInterceptor and AllExceptionsFilter, ConfigService for env access (never process.env directly), TypeScript strict mode. Use when editing .ts files in a NestJS project, creating modules/controllers/services/DTOs, working with Nest decorators, designing HTTP APIs, or when the working directory contains nest-cli.json or @nestjs/core in dependencies.
---

# NestJS Rules

Core rules for NestJS backends. Details live in `references/` — read as needed.

## Stack

Node.js, NestJS 10+, TypeScript strict, pnpm, `@nestjs/config` + `.env`, `class-validator` + `class-transformer`, ESLint 9 (flat config).

## Project architecture

```
src/
  main.ts                — bootstrap: CORS, /api prefix, ValidationPipe, filters, interceptors
  app.module.ts          — root module, ConfigModule.forRoot
  common/
    filters/             — AllExceptionsFilter
    interceptors/        — ResponseInterceptor
    middleware/          — LoggerMiddleware
    decorators/          — @Public() and similar
    dto/                 — shared DTOs (PaginationDto, etc.)
    constants/           — shared constants
  config/                — typed configs via registerAs
  types/                 — ApiResponse<T>, PaginatedResponse<T>, ApiErrorResponse
  utils/                 — pure helpers
  <domain>/              — modules: users/, auth/, products/
    <name>.module.ts
    <name>.controller.ts
    <name>.service.ts
    dto/
    entities/
```

## Key principles

### Controllers — thin

Validate input via DTO → call service → return result. **No business logic.**

```typescript
@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post()
	create(@Body() dto: CreateUserDto) {
		return this.usersService.create(dto);
	}

	@Get(":id")
	findOne(@Param("id") id: string) {
		return this.usersService.findOne(id);
	}
}
```

### Services — thick

All business logic lives here. Throw NestJS built-in exceptions.

```typescript
@Injectable()
export class UsersService {
	constructor(private readonly configService: ConfigService) {}

	async findOne(id: string): Promise<User> {
		const user = await this.repository.findOne({ where: { id } });
		if (!user) throw new NotFoundException(`User ${id} not found`);
		return user;
	}
}
```

### DI — constructor only

**Never** `new SomeService()` — only via constructor with decorators.

### Env — ConfigService only

**Never** `process.env.XXX` directly in business code:

```typescript
// ✅
constructor(private readonly configService: ConfigService) {}
const apiKey = this.configService.get<string>("API_KEY");

// ❌
const apiKey = process.env.API_KEY;
```

See also: `references/config.md`

## Response format — automatic

All responses are wrapped by `ResponseInterceptor`:

```json
{ "data": <result>, "statusCode": 200, "timestamp": "2026-..." }
```

Errors are formatted by `AllExceptionsFilter`:

```json
{
	"statusCode": 404,
	"message": "User not found",
	"timestamp": "2026-...",
	"path": "/api/users/123"
}
```

**Do not build the response manually in the controller** — just `return result`; the interceptor wraps it.

See also: `references/responses.md`

## DTO and validation

One DTO per operation. Use `class-validator` decorators:

```typescript
export class CreateUserDto {
	@IsString()
	@IsNotEmpty()
	@MinLength(2)
	name: string;

	@IsEmail()
	email: string;

	@IsOptional()
	@IsInt()
	@Min(18)
	age?: number;
}
```

See also: `references/dto.md`

## Naming

- **Files**: kebab-case with NestJS suffix — `user-profile.service.ts`, `create-user.dto.ts`
- **Classes**: PascalCase — `UserProfileService`, `CreateUserDto`
- **Interfaces/types**: PascalCase **without** prefix `I` — `ApiResponse`, NOT `IApiResponse`
- **URLs**: kebab-case — `/api/user-profiles`
- **File suffixes**: `.module.ts`, `.controller.ts`, `.service.ts`, `.dto.ts`, `.entity.ts`, `.guard.ts`, `.pipe.ts`, `.interceptor.ts`, `.filter.ts`

## Modules — structure

Each domain area = separate NestJS module:

```
users/
├── users.module.ts       — register controller, providers, exports
├── users.controller.ts
├── users.service.ts
├── dto/
│   ├── create-user.dto.ts
│   └── update-user.dto.ts
└── entities/
    └── user.entity.ts
```

See also: `references/modules.md`

## Key prohibitions

- ❌ `process.env.XXX` directly in business code (only via `ConfigService`)
- ❌ `new SomeService()` — DI only
- ❌ Business logic in controllers
- ❌ Manually shaping response objects in controllers
- ❌ Empty `catch {}` — rethrow or log with context
- ❌ `throw new Error()` — only NestJS built-ins (`NotFoundException`, `BadRequestException`, etc.)
- ❌ Prefix `I` on interfaces
- ❌ Multiple controllers in one file

## See also

- `references/modules.md` — module structure, DI, controller/service patterns
- `references/config.md` — ConfigService, registerAs, typed configs
- `references/responses.md` — ResponseInterceptor, AllExceptionsFilter, format
- `references/dto.md` — class-validator, validation, shared DTO