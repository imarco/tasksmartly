# Change: Add User Authentication

## Why
TaskSmartly needs a complete authentication system to allow users to securely access their personal task data. Users must be able to register, login, and manage their sessions across the application.

## What Changes
- Add login page with email/password and OAuth providers (Google, GitHub)
- Add signup/registration page with email verification support
- Add forgot password flow with email reset
- Add authentication state management in frontend
- Add protected route handling
- Add user session management via Supabase Auth
- Add logout functionality
- Create Dashboard page as post-login landing

## Impact
- Affected specs: authentication (new capability)
- Affected code:
  - `apps/web/src/` - New auth pages, stores, components
  - `apps/gateway/src/` - Auth API routes, callback handlers
  - `packages/shared/` - Auth types and schemas
