# Authentication Specification

## ADDED Requirements

### Requirement: Email Password Authentication
Users SHALL be able to register and login using email and password credentials via Supabase Auth.

#### Scenario: Successful registration
- **WHEN** a user submits valid email and password on the signup form
- **THEN** the system creates a new account in Supabase
- **AND** sends a verification email if configured
- **AND** redirects to login page with success message

#### Scenario: Successful login
- **WHEN** a user submits valid credentials on the login form
- **THEN** the system authenticates via Supabase
- **AND** stores the session in cookies
- **AND** redirects to Dashboard

#### Scenario: Invalid credentials
- **WHEN** a user submits invalid email or password
- **THEN** the system displays an error message
- **AND** does not create a session

### Requirement: OAuth Authentication
Users SHALL be able to login using third-party OAuth providers (Google, GitHub).

#### Scenario: OAuth login initiation
- **WHEN** a user clicks an OAuth provider button
- **THEN** the system redirects to the provider's authorization page

#### Scenario: OAuth callback success
- **WHEN** the OAuth provider returns with valid authorization
- **THEN** the system creates or links the user account
- **AND** creates a session
- **AND** redirects to Dashboard

### Requirement: Password Reset
Users SHALL be able to reset their password via email.

#### Scenario: Request password reset
- **WHEN** a user submits their email on the forgot password form
- **THEN** the system sends a password reset email via Supabase
- **AND** displays a confirmation message

#### Scenario: Reset password with valid token
- **WHEN** a user clicks the reset link and submits a new password
- **THEN** the system updates the password
- **AND** redirects to login page

### Requirement: Session Management
The system SHALL maintain user sessions securely across page navigations.

#### Scenario: Session persistence
- **WHEN** an authenticated user refreshes the page
- **THEN** the session is automatically restored from cookies
- **AND** the user remains logged in

#### Scenario: Session expiry
- **WHEN** a session expires
- **THEN** the user is redirected to login page
- **AND** previous session data is cleared

### Requirement: Protected Routes
Unauthenticated users SHALL be prevented from accessing protected pages.

#### Scenario: Access protected route without auth
- **WHEN** an unauthenticated user tries to access Dashboard
- **THEN** the system redirects to login page
- **AND** preserves the intended destination for post-login redirect

#### Scenario: Access protected route with auth
- **WHEN** an authenticated user accesses Dashboard
- **THEN** the page loads normally with user context

### Requirement: Logout
Users SHALL be able to logout and end their session.

#### Scenario: Successful logout
- **WHEN** a user clicks the logout button
- **THEN** the session is destroyed
- **AND** cookies are cleared
- **AND** user is redirected to login page
