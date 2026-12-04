---
name: create-endpoint
description: Add a new endpoint to an existing NestJS module. Use when you need a new method/route in an existing controller.
---

# Adding an endpoint

Skill for adding a new endpoint to an existing module.

## Order of operations

### Step 1 — DTO (if needed)

If the endpoint accepts a body or specific query parameters, create a DTO:

```
src/{module}/dto/{action}-{resource}.dto.ts
```

```typescript
/**
 * DTO for {operation description}.
 */
export class {Action}{Resource}Dto {
  // input fields
}
```

### Step 2 — Service method

Add a method to `{module}.service.ts`:

```typescript
/**
 * {What the method does}.
 * @returns {Description of return value}
 */
async methodName(dto: SomeDto): Promise<ReturnType> {
  // business logic
}
```

Rules:

- Maximum 50 lines per method (no exception for services)
- Throw NestJS exceptions on errors (`NotFoundException`, `BadRequestException`)
- Do not swallow errors silently — `AllExceptionsFilter` handles them

### Step 3 — Controller method

Add a method to `{module}.controller.ts`:

```typescript
@Get("route")  // or @Post, @Put, @Patch, @Delete
methodName(@Param("id") id: string, @Body() dto: SomeDto) {
  return this.service.methodName(dto);
}
```

Rules:

- Thin controller: validate input + call service
- Do not shape the response manually — `ResponseInterceptor` wraps automatically
- Use `@HttpCode()` when status differs from default

### Step 4 — Verification

Ensure:

- New DTO is imported in the controller
- Service method is called correctly
- URL does not conflict with existing routes

## Common patterns

### GET with filtering

```typescript
// DTO
export class Filter{Resource}Dto {
  search?: string;
  status?: string;
  page?: number = 1;
  limit?: number = 20;
}

// Controller
@Get()
findAll(@Query() filter: Filter{Resource}Dto) {
  return this.service.findAll(filter);
}
```

### POST with nested data

```typescript
// Controller
@Post()
create(@Body() dto: Create{Resource}Dto) {
  return this.service.create(dto);
}
```

### PATCH for partial update

```typescript
// Controller
@Patch(":id")
update(@Param("id") id: string, @Body() dto: Update{Resource}Dto) {
  return this.service.update(+id, dto);
}
```

## Checklist

- [ ] DTO created (if there is input data)
- [ ] Service method added with JSDoc
- [ ] Controller method added with correct HTTP decorator
- [ ] URL does not conflict with existing routes
- [ ] Service method <= 50 lines