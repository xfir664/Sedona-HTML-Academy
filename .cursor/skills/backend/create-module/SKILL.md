---
name: create-module
description: Step-by-step creation of a NestJS module. Use when you need a new resource/domain area with full structure (module + controller + service + dto + entity).
---

# Creating a NestJS module

Skill for creating a new domain module with full structure.

## File structure

When creating module `{name}`, create these files:

```
src/{name}/
  {name}.module.ts
  {name}.controller.ts
  {name}.service.ts
  dto/
    create-{name}.dto.ts
    update-{name}.dto.ts
  entities/
    {name}.entity.ts
  helpers/                 # optional: private helpers for this module only
    {name}-something.ts
```

Private helpers (one domain module) stay **inside** `src/{name}/` (same file, `helpers/`, next to `*.service.ts`). Global `src/utils/` only when there are **2+ domain modules**.

## Step 1 — Entity

File: `src/{name}/entities/{name}.entity.ts`

```typescript
export class {Name}Entity {
  id: number;
  // ... entity fields
  createdAt: Date;
  updatedAt: Date;
}
```

## Step 2 — DTOs

File: `src/{name}/dto/create-{name}.dto.ts`

```typescript
/**
 * DTO for creating {name}.
 * Add class-validator decorators if the package is installed.
 */
export class Create{Name}Dto {
  // fields for create (no id, createdAt, updatedAt)
}
```

File: `src/{name}/dto/update-{name}.dto.ts`

```typescript
import { Create{Name}Dto } from "./create-{name}.dto";

/**
 * DTO for updating {name}.
 * All fields are optional (Partial).
 */
export class Update{Name}Dto implements Partial<Create{Name}Dto> {
  // same fields, but optional
}
```

## Step 3 — Service

File: `src/{name}/{name}.service.ts`

```typescript
import { Injectable, NotFoundException } from "@nestjs/common";
import { Create{Name}Dto } from "./dto/create-{name}.dto";
import { Update{Name}Dto } from "./dto/update-{name}.dto";

@Injectable()
export class {Name}Service {
  /** Get all records */
  findAll() { ... }

  /** Get one record by ID */
  findOne(id: number) { ... }

  /** Create a new record */
  create(dto: Create{Name}Dto) { ... }

  /** Update a record */
  update(id: number, dto: Update{Name}Dto) { ... }

  /** Delete a record */
  remove(id: number) { ... }
}
```

## Step 4 — Controller

File: `src/{name}/{name}.controller.ts`

```typescript
import { Controller, Get, Post, Put, Delete, Param, Body } from "@nestjs/common";
import { {Name}Service } from "./{name}.service";
import { Create{Name}Dto } from "./dto/create-{name}.dto";
import { Update{Name}Dto } from "./dto/update-{name}.dto";

@Controller("{name}")
export class {Name}Controller {
  constructor(private readonly service: {Name}Service) {}

  @Get()
  findAll() { return this.service.findAll(); }

  @Get(":id")
  findOne(@Param("id") id: string) { return this.service.findOne(+id); }

  @Post()
  create(@Body() dto: Create{Name}Dto) { return this.service.create(dto); }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: Update{Name}Dto) {
    return this.service.update(+id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) { return this.service.remove(+id); }
}
```

## Step 5 — Module

File: `src/{name}/{name}.module.ts`

```typescript
import { Module } from "@nestjs/common";
import { {Name}Controller } from "./{name}.controller";
import { {Name}Service } from "./{name}.service";

@Module({
  controllers: [{Name}Controller],
  providers: [{Name}Service],
  exports: [{Name}Service],
})
export class {Name}Module {}
```

## Step 6 — Registration

Add `{Name}Module` to the `imports` array in `app.module.ts`.

## Checklist

- [ ] Entity created with typed fields
- [ ] Create/Update DTOs defined
- [ ] Service has CRUD methods with error handling
- [ ] Controller is thin — decorators and service calls only
- [ ] Module registers controller and service
- [ ] Module added to `app.module.ts`
- [ ] JSDoc on exported methods