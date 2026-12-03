# Security Model & Threat Mitigations

Implemented in [`src/lib/auth.ts`](../src/lib/auth.ts), [`src/lib/booking.ts`](../src/lib/booking.ts), and [`src/lib/payment.ts`](../src/lib/payment.ts).

1. **Admin Session Integrity & Password Hashing:**
   - Admin credentials are stored with unique 16-byte random salts + 64-byte `crypto.scryptSync` key derivation (`salt:hashHex`) compared via `crypto.timingSafeEqual`.
   - Sessions use HMAC-SHA256 signed base64url tokens inside `HttpOnly`, `SameSite=Lax` cookies (`gh_admin_session`), marked `Secure` in production.
   - All `/api/admin/*` endpoints fail closed with `401 Unauthorized` when session verification fails.

2. **Guest Reservation Isolation (Zero Enumeration):**
   - `booking_reference` values alone never expose guest PII.
   - `GET /api/reservations/[ref]` requires the 48-character CSPRNG `access_token` (compared constant-time), returning `401` when omitted and `403` when mismatched.

3. **Payment Webhook Signature & Replay Defense:**
   - `POST /api/payments/webhook` validates raw request payload bytes against `x-grand-hotel-signature` (`HMAC-SHA256` with `PAYMENT_WEBHOOK_SECRET`), returning `401` on invalid signatures.
   - `payment_webhook_events.event_id` enforces a SQLite `UNIQUE` constraint so duplicate webhook deliveries safely return `{ deduplicated: true }` without double-mutating state.
   - **Secret Hygiene:** `ADMIN_SESSION_SECRET` and `PAYMENT_WEBHOOK_SECRET` are loaded strictly server-side inside `.env.local` (gitignored); production builds reject fallback dev secrets.

4. **Safe `.glb` Model URL Validation:**
   - `/api/admin/rooms` and `/api/admin/facilities` reject non-relative / non-HTTPS asset URLs (`must start with / or https://`), blocking `javascript:` or `data:` injection attempts.

5. **Administrative Audit Trail:**
   - Every login, room mutation, bathtub toggle, availability block, cancellation, and sandbox refund appends an immutable record to `audit_logs`.
