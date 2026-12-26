# Week 11 Answers

## 1. 401 vs 403

`GET /bookings` without a token returns 401 Unauthorized. `POST /events` with Dara’s valid student token returns 403 Forbidden: 401 means the request is not authenticated, while 403 means the user is authenticated but lacks permission.

## 2. Password hashes

Argon2 is a one-way password hash, so the attacker cannot turn Dara’s `passwordHash` back into `student-pass`; they can only try candidate passwords and check them against the hash. Argon2 also uses a salt, so identical passwords get different hashes. Unsalted SHA-256 is very fast to guess against and produces the same hash for the same password, making large-scale guessing and precomputed lookup tables much more effective.

## 3. Changing the JWT role

`this.jwt.verifyAsync<JwtPayload>(token)` in `JwtAuthGuard` refuses the edited token because changing its payload invalidates the signature. Without the server’s JWT secret, the student cannot create a valid replacement signature, so verification throws and the guard returns 401.

## 4. Why the API checks roles

The Vue router only controls what the browser displays; a user can bypass it and send an HTTP request directly to the API. The API’s `JwtAuthGuard` and `RolesGuard` enforce authentication and organiser permissions on the server, returning 401 or 403 as appropriate.

## 5. localStorage and httpOnly cookies

An XSS script can read a token from `localStorage` and send it to an attacker, who could use it to make API requests as that user until it expires or is revoked. JavaScript cannot read an `httpOnly` cookie, which makes stealing the token that way harder, though an XSS script could still make requests from the affected page.