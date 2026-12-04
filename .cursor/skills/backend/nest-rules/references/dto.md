# DTO and validation

## Principles

- **One DTO per operation**: `CreateUserDto`, `UpdateUserDto`, `LoginDto`
- **Classes, not interfaces** — `class-validator` decorators work only on classes (interfaces are erased at runtime)
- **Location**:
  - Module-specific: `src/<module>/dto/`
  - Reused (2+ modules): `src/common/dto/`

## Basic DTO

`src/users/dto/create-user.dto.ts`:

```typescript
import {
	IsEmail,
	IsString,
	IsNotEmpty,
	IsOptional,
	IsInt,
	Min,
	Max,
	MinLength,
	MaxLength,
} from "class-validator";

export class CreateUserDto {
	@IsString()
	@IsNotEmpty()
	@MinLength(2)
	@MaxLength(100)
	name: string;

	@IsEmail()
	email: string;

	@IsString()
	@MinLength(8)
	password: string;

	@IsOptional()
	@IsInt()
	@Min(18)
	@Max(120)
	age?: number;
}
```

## Update DTO via PartialType

For updates — `PartialType` from `@nestjs/mapped-types`:

```typescript
import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";

export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

All fields become optional while keeping validators.

Other utilities:

- `PickType(CreateUserDto, ["email", "password"])` — selected fields only
- `OmitType(CreateUserDto, ["password"])` — all except specified
- `IntersectionType(A, B)` — merge

## Nested objects

```typescript
import { Type } from "class-transformer";
import { ValidateNested, IsArray } from "class-validator";

class AddressDto {
	@IsString()
	city: string;

	@IsString()
	street: string;
}

export class CreateUserDto {
	@IsString()
	name: string;

	@ValidateNested()
	@Type(() => AddressDto) // ← required for nested
	address: AddressDto;

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => AddressDto)
	additionalAddresses: AddressDto[];
}
```

## Enum validation

```typescript
import { IsEnum } from "class-validator";

export enum UserRole {
	ADMIN = "admin",
	USER = "user",
	GUEST = "guest",
}

export class CreateUserDto {
	@IsEnum(UserRole)
	role: UserRole;
}
```

## Type transformation

Query parameters from URLs are always strings. For automatic conversion:

### In main.ts (recommended)

```typescript
app.useGlobalPipes(
	new ValidationPipe({
		transform: true,
		transformOptions: { enableImplicitConversion: true },
	})
);
```

This enables auto-conversion of `@IsInt() page` from `"1"` → `1`.

### Or manually

```typescript
import { Transform } from "class-transformer";

export class PaginationDto {
	@IsOptional()
	@IsInt()
	@Min(1)
	@Transform(({ value }) => parseInt(value, 10))
	page?: number = 1;

	@IsOptional()
	@IsInt()
	@Min(1)
	@Max(100)
	@Transform(({ value }) => parseInt(value, 10))
	perPage?: number = 20;
}
```

## Reusable DTOs

`src/common/dto/pagination.dto.ts`:

```typescript
import { IsOptional, IsInt, Min, Max, IsString } from "class-validator";

export class PaginationDto {
	@IsOptional()
	@IsInt()
	@Min(1)
	page?: number = 1;

	@IsOptional()
	@IsInt()
	@Min(1)
	@Max(100)
	perPage?: number = 20;

	@IsOptional()
	@IsString()
	sort?: string;

	@IsOptional()
	@IsString()
	search?: string;
}
```

Usage:

```typescript
@Get()
findAll(@Query() query: PaginationDto) {
  return this.service.findAll(query);
}
```

## Whitelisting and extra-field protection

In `main.ts`:

```typescript
new ValidationPipe({
	whitelist: true, // strips fields not described in DTO
	forbidNonWhitelisted: true, // or returns 400 on extra fields
	transform: true,
});
```

Protects against mass-assignment: if the client sends `{ email, password, role: "admin" }` but `CreateUserDto` has no `role` — the field is stripped.

## Common mistakes

### ❌ Using interface instead of class

```typescript
// ❌ does not work — validation will not run
export interface CreateUserDto {
	email: string;
}

// ✅
export class CreateUserDto {
	@IsEmail()
	email: string;
}
```

### ❌ Forgetting `@Type` on nested objects

```typescript
// ❌ address is not transformed to AddressDto class
@ValidateNested()
address: AddressDto;

// ✅
@ValidateNested()
@Type(() => AddressDto)
address: AddressDto;
```

### ❌ DTO with multiple responsibilities

```typescript
// ❌ one DTO for create and update with many optional fields
export class UserDto {
	@IsOptional() @IsString() name?: string;
	@IsOptional() @IsEmail() email?: string;
	@IsOptional() @IsString() password?: string;
}

// ✅ separate
export class CreateUserDto {
	/* all required */
}
export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

## Rules

- ✅ One DTO per operation
- ✅ All fields explicitly annotated with `class-validator` decorators
- ✅ `PartialType` for update
- ✅ `@Type(() => ClassName)` for nested objects
- ✅ Reusable DTOs in `common/dto/`
- ❌ `interface` instead of `class`
- ❌ DTO with optional fields for every use case