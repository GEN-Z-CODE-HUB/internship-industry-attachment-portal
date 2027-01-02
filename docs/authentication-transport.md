# Browser Authentication Transport

**Status:** Agreed interim contract for Issue #69; server-side revocation
remains dependent on Issue #70.

## Browser transport

The frontend uses short-lived bearer access tokens held only in JavaScript
memory. It must not write access tokens, passwords, or refresh tokens to
`localStorage`, `sessionStorage`, URLs, or logs. Reloading or closing the page
ends the browser session; the user must sign in again. There is no "remember
me" behavior or refresh token.

`POST /api/v1/auth/login` accepts an email and password and returns
`access_token`, `token_type`, and `expires_in`. The frontend sends the access
token in the `Authorization: Bearer` header. `GET /api/v1/auth/me` returns the
authenticated user's server-side ID, email, active status, and role. The
frontend uses this response—not route names, user input, or token claims—to
select the role-specific workspace and navigation.

The current four roles remain `student`, `company_representative`,
`university_supervisor`, and `university_administrator`. Browser route guards
are a user-experience control only; API authorization remains authoritative.
A `401` clears the in-memory session and returns the user to sign-in. A `403`
shows an access-denied state and must not change or escalate the user's role.

Sign-out clears the in-memory token and calls `POST /api/v1/auth/logout`. The
current backend endpoint is stateless and does not revoke issued tokens; a
token may remain usable until its 30-minute expiry. The client must not
describe this as server-side revocation. Issue #70 must implement and verify
revocation, shared rate limiting, and the production session policy before
this flow is treated as production-ready.

The bearer token is accessible to JavaScript while the page is open, so this
interim transport does not protect against a successful same-origin script
injection. Production use requires HTTPS and appropriate content-security
controls. Replacing this contract with a cookie session requires a reviewed
design for `HttpOnly`, `Secure`, `SameSite`, CSRF protection, and server-side
revocation.
