# Configuration — ConfigService and typed configs

## Principle

**Never** access `process.env.XXX` directly in business code. Only via `ConfigService` from `@nestjs/config`.

Reasons:

- Type safety
- Central place for defaults and validation
- Easy mocking in tests
- Explicit documentation of all ENV variables

## Typed config via `registerAs`

`src/config/app.config.ts`:

```typescript
import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
	port: parseInt(process.env.PORT ?? "3000", 10),
	apiPrefix: process.env.API_PREFIX ?? "api",
	corsOrigin: process.env.CORS_ORIGIN ?? "*",
	nodeEnv: process.env.NODE_ENV ?? "development",
}));
```

`src/config/database.config.ts`:

```typescript
import { registerAs } from "@nestjs/config";

export default registerAs("database", () => ({
	host: process.env.DB_HOST ?? "localhost",
	port: parseInt(process.env.DB_PORT ?? "5432", 10),
	username: process.env.DB_USER ?? "postgres",
	password: process.env.DB_PASSWORD ?? "",
	database: process.env.DB_NAME ?? "app",
	synchronize: process.env.NODE_ENV === "development",
}));
```

**The only place** where `process.env` is allowed — files in `src/config/*.config.ts`. After that — `ConfigService` only.

## Registration in AppModule

```typescript
import { ConfigModule } from "@nestjs/config";
import appConfig from "./config/app.config";
import databaseConfig from "./config/database.config";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true, // available everywhere without import
			load: [appConfig, databaseConfig],
			envFilePath: [".env.local", ".env"],
		}),
		// ... other modules
	],
})
export class AppModule {}
```

## Usage in a service

```typescript
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class PaymentService {
	constructor(private readonly configService: ConfigService) {}

	async processPayment(amount: number): Promise<void> {
		// Value from namespaced config
		const apiKey = this.configService.get<string>("app.stripeApiKey");
		const currency = this.configService.get<string>("app.currency", "USD"); // with default

		// Or entire namespace at once
		const appConfig = this.configService.get("app");
	}
}
```

## Typing get<T>

```typescript
// ✅ explicit type
const port = this.configService.get<number>("app.port");

// ✅ with default
const env = this.configService.get<string>("app.nodeEnv", "development");

// ❌ no type — returns any/unknown
const port = this.configService.get("app.port");
```

## Validating environment variables

Via Joi (or `class-validator`):

```typescript
import * as Joi from "joi";

ConfigModule.forRoot({
	isGlobal: true,
	load: [appConfig],
	validationSchema: Joi.object({
		NODE_ENV: Joi.string()
			.valid("development", "production", "test")
			.default("development"),
		PORT: Joi.number().default(3000),
		DB_HOST: Joi.string().required(),
		DB_PORT: Joi.number().default(5432),
		JWT_SECRET: Joi.string().required().min(32),
	}),
	validationOptions: {
		abortEarly: false, // show all errors at once
	},
});
```

On app startup, if env is invalid — the service will not start with a clear error.

## Env files

- `.env` — default, **must not** be committed (in `.gitignore`)
- `.env.example` — template with empty values, **committed** (documents all variables)
- `.env.local` — local override (not committed)
- `.env.test` — for tests (not committed)

Example `.env.example`:

```
NODE_ENV=development
PORT=3005

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=
DB_NAME=app

# JWT
JWT_SECRET=
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

## Prohibitions

- ❌ `process.env.XXX` in services, controllers, any business code
- ❌ Hardcoded secrets in config defaults
- ❌ Missing `.env.example` in the repository
- ❌ Committing `.env` with real values
- ❌ `configService.get` without type parameter — loses typing