# NestJS modules, controllers, services

## Module structure

Each domain area is a separate module:

```
users/
├── users.module.ts
├── users.controller.ts
├── users.service.ts
├── dto/
│   ├── create-user.dto.ts
│   └── update-user.dto.ts
├── entities/
│   └── user.entity.ts
└── users.service.spec.ts
```

### users.module.ts

```typescript
import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";

@Module({
	controllers: [UsersController],
	providers: [UsersService],
	exports: [UsersService], // only if other modules need it
})
export class UsersModule {}
```

Registration in `app.module.ts`:

```typescript
@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
		UsersModule,
		AuthModule,
	],
})
export class AppModule {}
```

## Controller — thin

Controller responsibilities:

1. Accept HTTP request
2. Validate input (via DTO + ValidationPipe)
3. Call service method
4. Return result (`ResponseInterceptor` wraps)

```typescript
import {
	Controller,
	Get,
	Post,
	Put,
	Delete,
	Param,
	Body,
	Query,
	HttpCode,
} from "@nestjs/common";

@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get()
	findAll(@Query() query: PaginationDto) {
		return this.usersService.findAll(query);
	}

	@Get(":id")
	findOne(@Param("id") id: string) {
		return this.usersService.findOne(id);
	}

	@Post()
	create(@Body() dto: CreateUserDto) {
		return this.usersService.create(dto);
	}

	@Put(":id")
	update(@Param("id") id: string, @Body() dto: UpdateUserDto) {
		return this.usersService.update(id, dto);
	}

	@Delete(":id")
	@HttpCode(204)
	remove(@Param("id") id: string) {
		return this.usersService.remove(id);
	}
}
```

### Rules

- **Do not shape the response manually** — `return this.service.xxx()`, wrapping happens automatically
- **Do not handle errors in the controller** — the service throws, `AllExceptionsFilter` handles
- **`@HttpCode(204)`** for DELETE with no response body
- **Always type `@Body()` with a DTO class**, not an interface (required for `class-validator`)

## Service — thick

All business logic. The service:

- Injects dependencies via constructor
- Has access to repositories/other services/ConfigService
- Throws NestJS exceptions on errors
- Knows nothing about HTTP (no `Request`/`Response` in signatures)

```typescript
import {
	Injectable,
	Logger,
	NotFoundException,
	ConflictException,
} from "@nestjs/common";

@Injectable()
export class UsersService {
	private readonly logger = new Logger(UsersService.name);

	constructor(
		private readonly usersRepository: UsersRepository,
		private readonly configService: ConfigService
	) {}

	/**
	 * Finds a user by ID or throws NotFoundException.
	 */
	async findOne(id: string): Promise<User> {
		const user = await this.usersRepository.findOne(id);
		if (!user) {
			throw new NotFoundException(`User with id "${id}" not found`);
		}
		return user;
	}

	/**
	 * Creates a user with unique email check.
	 */
	async create(dto: CreateUserDto): Promise<User> {
		const existing = await this.usersRepository.findByEmail(dto.email);
		if (existing) {
			throw new ConflictException(
				`User with email "${dto.email}" already exists`
			);
		}

		const user = await this.usersRepository.create(dto);
		this.logger.log(`User created: ${user.id}`);
		return user;
	}
}
```

### Rules

- **Logger** via `new Logger(ClassName.name)` for log context
- **NotFoundException / BadRequestException / ConflictException / UnauthorizedException / ForbiddenException** — standard set
- **One responsibility per service** — if it grows, split sub-services (`UsersStatsService`, `UsersAuthService`)
- **Never** swallow errors with empty catch — log + rethrow, or handle meaningfully

## DI — constructor only

```typescript
// ✅
@Injectable()
export class OrdersService {
	constructor(
		private readonly usersService: UsersService,
		private readonly productsService: ProductsService,
		private readonly configService: ConfigService
	) {}
}

// ❌ NEVER
const users = new UsersService(); // breaks DI, testability, singletons
```

## Exporting a service across modules

If `UsersService` is needed in `AuthModule`:

```typescript
// users.module.ts
@Module({
	controllers: [UsersController],
	providers: [UsersService],
	exports: [UsersService], // ← export
})
export class UsersModule {}

// auth.module.ts
@Module({
	imports: [UsersModule], // ← import whole module
	providers: [AuthService],
})
export class AuthModule {}

// auth.service.ts
@Injectable()
export class AuthService {
	constructor(private readonly usersService: UsersService) {} // ← available
}
```

## Testing

- Unit tests: `users.service.spec.ts` next to the file
- E2E: `test/users.e2e-spec.ts`
- Mocks: `Test.createTestingModule` + `useValue`/`useFactory`

```typescript
describe("UsersService", () => {
	let service: UsersService;

	beforeEach(async () => {
		const module = await Test.createTestingModule({
			providers: [
				UsersService,
				{ provide: UsersRepository, useValue: mockRepository },
			],
		}).compile();

		service = module.get<UsersService>(UsersService);
	});

	it("throws NotFoundException when user does not exist", async () => {
		mockRepository.findOne.mockResolvedValue(null);
		await expect(service.findOne("nonexistent")).rejects.toThrow(
			NotFoundException
		);
	});
});
```