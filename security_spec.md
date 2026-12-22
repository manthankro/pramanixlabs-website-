# PramanixLabs Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path not explicitly matched denies all reads and writes.
2. **PII Isolation**: `bookings`, `newsletterSubscribers`, and `exposureChecks` contain visitor PII/domains. Public visitors may only `create` validated records; `get`, `list`, `update`, and `delete` are restricted strictly to verified admins (`isAdmin()`).
3. **Email Spoofing Guard**: Admin email checks MUST require `request.auth.token.email_verified == true`.
4. **Strict Keys & Schema Blueprints**: Every `create` enforces exact required/allowed keys (`hasAll` + `hasOnly`), type checks, regex formats, and explicit `.size()` bounds matching `firebase-blueprint.json`.
5. **Path Variable Hardening**: Every single-document rule (`get`, `create`, `update`, `delete`) enforces `isValidId(docId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). `list` rules omit `isValidId()`.
6. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` on admin booking updates. Client-forged timestamps are rejected.
7. **Immutable Fields & Terminal State Locking**: On booking updates, only `status` and `updatedAt` may change (`affectedKeys().hasOnly(['status', 'updatedAt'])`), and `archived` bookings cannot revert to non-archived states without creating a new record.
8. **No Self-Assigned Admin**: `/admins/{adminId}` denies all client writes (`allow write: if false`).

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated PII Scrape (`GET /bookings/PMX-100001`)**: Denied — public users cannot read bookings.
2. **Unauthenticated List Scrape (`LIST /newsletterSubscribers`)**: Denied — list requires `isAdmin()`.
3. **Email Spoof Admin Access**: Signed-in user with `email: "avinashlonkar48@gmail.com"` and `email_verified: false` attempts `LIST /bookings`: Denied.
4. **Shadow Field Injection on Booking Create**: Adds `{ isVerified: true, role: "admin" }` alongside valid fields: Denied by `hasOnly(...)`.
5. **Status Skipping on Booking Create**: Submits `{ status: "contacted" }` or `{ status: "archived" }` on create: Denied — create requires `status == "new"`.
6. **Forged Timestamp on Create**: Submits `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`: Denied.
7. **Malformed Email Injection**: Submits `{ email: "not-an-email" }` to `newsletterSubscribers`: Denied by regex guard.
8. **Oversized Name / Company String (Denial of Wallet)**: Submits 1500-char `name` or `company` on `bookings`: Denied by `.size()` bounds.
9. **ID Poisoning**: Targets `/bookings/bad$id%20with%20spaces` or 200-char ID: Denied by `isValidId()`.
10. **Invalid Domain Preview Injection**: Submits `{ domain: "http://evil script/path" }` to `exposureChecks`: Denied by RE2-safe domain regex.
11. **Booking Immutable Field Tampering**: Admin attempts to modify `email` or `referenceId` during `update`: Denied by `affectedKeys().hasOnly(['status', 'updatedAt'])`.
12. **Self-Assigned Admin Escalation**: Authenticated non-admin attempts `CREATE /admins/{uid}`: Denied — `/admins` blocks all client writes.
