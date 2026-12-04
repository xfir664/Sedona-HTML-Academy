# Public error contract (BFF → browser)

Aligned with [`public-api-errors.mdc`](../public-api-errors.mdc) and client `getPublicClientErrorMessage`.

## Error response body

Minimum for UI:

```json
{
  "statusCode": 502,
  "message": "Service temporarily unavailable. Please try again later."
}
```

Optional (if agreed with Nest / shared API):

```json
{
  "statusCode": 404,
  "message": "Data not found.",
  "code": "USER_NOT_FOUND"
}
```

### Validation (HTTP 422)

For forms BFF **normalizes** upstream validation, does not return raw Laravel/Nest/class-validator body:

```json
{
  "statusCode": 422,
  "message": "Please check the entered data.",
  "errors": {
    "email": ["Enter a valid email."],
    "password": ["This field is required."]
  }
}
```

- **`errors`** — `Record<string, string[]>`; key = form field name, values — **short** user messages without URL/stack.
- Messages in `errors` pass the same “technical leak” check as `message`.
- BFF may map upstream `message[]` / nested DTO errors to a flat field object via pure function + unit test.

On client: bind form fields from `errors`; general toast — `message`. Do not parse raw transport `FetchError.message`.

## Fields

- **`message`** — short **user-facing** text; no URL, stack, internal paths, raw upstream body.
- **`code`** — stable machine code for UI logic (optional); do not substitute raw Nest exception text.
- **Do not return:** `stack`, full `upstream`, headers with secrets, backend host/port.

## Server vs client

| Layer | Log | Response / UI |
|------|-----|------------|
| BFF (Nitro, Route Handler) | full upstream + context | public JSON only |
| Client (`useApi`, `$fetch`) | `console.error` OK without secrets | `getPublicClientErrorMessage(err)` + field `errors` |

## Status mapping (default)

| HTTP | Public `message` |
|------|---------------------|
| 400 | safe text from upstream **or** “Check your data…” |
| 401 | “Authorization required.” |
| 403 | “Access denied.” |
| 404 | “Data not found.” |
| 409 | “Data conflict. Try refreshing the page.” |
| 422 | “Please check the entered data.” + `errors` when present |
| 429 | “Too many requests. Try again later.” |
| 5xx | “Service temporarily unavailable…” |

Before showing text from upstream — check for “technical leak” (URL, `[POST]`, stack, `.ts:`).

## With Nest backend

- BFF may proxy Nest envelope (`data` / `message` / `statusCode`) — browser gets **already normalized** object.
- Domain `code` from Nest — forward only if whitelisted and free of technical detail.
- ValidationPipe / DTO errors on Nest — map to `errors` on BFF, do not forward raw array to UI.