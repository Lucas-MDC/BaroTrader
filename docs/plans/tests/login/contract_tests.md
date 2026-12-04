<a id="login-contract"></a>
### Contract

<a id="login-con-001"></a>
#### LOGIN-CON-001: login form and session endpoint contract
Source: Added
Conditions:
- Home and `/login` share #login-form with #username-login, #password-login, #login-button, and #login-feedback.
- The client sends username and password as a JSON POST request to /api/login.
- A successful response returns the authenticated public user, including `createdAt`, and establishes the configured session cookie.
- GET /api/session returns the authenticated public user, including that user's `createdAt`, only for a valid JWT; otherwise it returns HTTP 401 without profile data.
- The `createdAt` value returned by /api/session belongs to the account identified by that session's JWT, and public user data excludes password hashes and salts.
- Unauthenticated access to `/account` redirects to `/login` and returns to the requested internal location after login.
- Authentication failures use the same public error contract for unknown users and incorrect passwords.
