# Week 06 — Answers

### 1. DELETE idempotency
Yes, DELETE is still idempotent. Idempotency means repeating the same request has the same intended effect on the resource. The first request deletes the event, and the second request returns 404 because the event no longer exists. The resource remains deleted after both requests.

### 2. CORS
The browser blocks the response because of its Same-Origin Policy and CORS rules. The API server must allow requests from the Vue application's origin. `curl` can still read the response because curl is not a browser and does not enforce browser CORS restrictions.

### 3. Dependency Injection
NestJS creates the `EventsService` through its dependency injection container. It creates and manages the service when needed and injects it into `EventsController` through the constructor. Nest manages the service instance rather than the controller creating it manually with `new`.

### 4. Validation and forbidden fields
The global `ValidationPipe` with `whitelist: true` and `forbidNonWhitelisted: true` rejects properties that are not allowed by the DTO. Therefore, the `booked` field is rejected with a 400 Bad Request. Without `forbidNonWhitelisted`, unknown properties would be stripped instead of causing an error.

### 5. Booking seat validation
The seat availability rule belongs in `BookingsService` because it is a business rule. The controller should handle HTTP requests and call the service, while the Vue frontend cannot be trusted to enforce the rule because clients can send requests directly to the API.