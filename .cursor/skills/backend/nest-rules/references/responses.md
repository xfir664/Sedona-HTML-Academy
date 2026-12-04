# Responses — ResponseInterceptor and AllExceptionsFilter

## Standard format

All application responses are normalized to one structure by global components.

### Success (200–299)

```json
{
	"data": { "id": "123", "name": "Ivan" },
	"statusCode": 200,
	"timestamp": "2026-04-09T10:30:00.000Z"
}
```

### Error (4xx/5xx)

```json
{
	"statusCode": 404,
	"message": "User with id \"123\" not found",
	"timestamp": "2026-04-09T10:30:00.000Z",
	"path": "/api/users/123"
}
```

## ResponseInterceptor

`src/common/interceptors/response.interceptor.ts`:

```typescript
import {
	CallHandler,
	ExecutionContext,
	Injectable,
	NestInterceptor,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

export interface ApiResponse<T> {
	data: T;
	statusCode: number;
	timestamp: string;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
	T,
	ApiResponse<T>
> {
	intercept(
		context: ExecutionContext,
		next: CallHandler
	): Observable<ApiResponse<T>> {
		const response = context.switchToHttp().getResponse();
		return next.handle().pipe(
			map(data => ({
				data,
				statusCode: response.statusCode,
				timestamp: new Date().toISOString(),
			}))
		);
	}
}
```

Register globally in `main.ts`:

```typescript
app.useGlobalInterceptors(new ResponseInterceptor());
```

## AllExceptionsFilter

`src/common/filters/all-exceptions.filter.ts`:

```typescript
import {
	ArgumentsHost,
	Catch,
	ExceptionFilter,
	HttpException,
	HttpStatus,
	Logger,
} from "@nestjs/common";
import { Request, Response } from "express";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	private readonly logger = new Logger(AllExceptionsFilter.name);

	catch(exception: unknown, host: ArgumentsHost): void {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();
		const request = ctx.getRequest<Request>();

		const statusCode =
			exception instanceof HttpException
				? exception.getStatus()
				: HttpStatus.INTERNAL_SERVER_ERROR;

		const message =
			exception instanceof HttpException
				? exception.message
				: "Internal server error";

		// Log 5xx with full stack
		if (statusCode >= 500) {
			this.logger.error(
				`${request.method} ${request.url}`,
				exception instanceof Error ? exception.stack : String(exception)
			);
		}

		response.status(statusCode).json({
			statusCode,
			message,
			timestamp: new Date().toISOString(),
			path: request.url,
		});
	}
}
```

Registration in `main.ts`:

```typescript
app.useGlobalFilters(new AllExceptionsFilter());
```

## Main.ts — full bootstrap

```typescript
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";
import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { ResponseInterceptor } from "./common/interceptors/response.interceptor";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const configService = app.get(ConfigService);

	// CORS
	app.enableCors({
		origin: configService.get<string>("app.corsOrigin"),
		credentials: true,
	});

	// Global prefix
	app.setGlobalPrefix("api");

	// DTO validation
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true, // strip fields not in DTO
			forbidNonWhitelisted: true, // reject extra fields
			transform: true, // auto-transform primitives (string → number)
			transformOptions: { enableImplicitConversion: true },
		})
	);

	// Global filters and interceptors
	app.useGlobalFilters(new AllExceptionsFilter());
	app.useGlobalInterceptors(new ResponseInterceptor());

	const port = configService.get<number>("app.port") ?? 3000;
	await app.listen(port);
}
bootstrap();
```

## Working with responses

### In the controller — just `return`

```typescript
// ✅
@Get(":id")
findOne(@Param("id") id: string) {
  return this.service.findOne(id); // interceptor wraps
}

// ❌ Do NOT do this
@Get(":id")
findOne(@Param("id") id: string, @Res() res: Response) {
  const user = await this.service.findOne(id);
  res.json({ data: user, statusCode: 200, timestamp: ... }); // double wrap
}
```

### In the service — throw NestJS exceptions

```typescript
// ✅
throw new NotFoundException(`User ${id} not found`);
throw new BadRequestException("Invalid email format");
throw new ConflictException(`Email "${email}" already registered`);
throw new UnauthorizedException("Invalid credentials");
throw new ForbiddenException("You don't have permission for this action");

// ❌
throw new Error("User not found"); // becomes 500 instead of 404
```

### Custom exceptions

If you need a specific code/format — extend `HttpException`:

```typescript
export class PaymentFailedException extends HttpException {
	constructor(reason: string) {
		super(
			{
				message: "Payment failed",
				reason,
				code: "PAYMENT_FAILED",
			},
			HttpStatus.PAYMENT_REQUIRED
		);
	}
}
```

## Pagination

```typescript
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

@Get()
async findAll(@Query() query: PaginationDto): Promise<PaginatedResponse<User>> {
  return this.usersService.findAll(query);
}
```

`ResponseInterceptor` wraps this as:

```json
{
  "data": {
    "items": [...],
    "total": 100,
    "page": 1,
    "perPage": 20,
    "totalPages": 5
  },
  "statusCode": 200,
  "timestamp": "..."
}
```

## Prohibitions

- ❌ `@Res()` in the controller to shape the response manually
- ❌ `throw new Error()` instead of NestJS exceptions
- ❌ Empty `catch {}` in the service
- ❌ Manually building `{ data, statusCode, timestamp }` in controllers
- ❌ Logging errors without context (class name / URL)