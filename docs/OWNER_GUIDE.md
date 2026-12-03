# Hotel Owner & Concierge Operations Guide

All property content, 3D room fixtures, rates, operational blocks, and reservations are managed live at `/admin`.

## Common Workflows

1. **Signing In (`/admin`):**
   - Navigate to `http://127.0.0.1:3100/admin` (or your deployed domain `/admin`).
   - Sign in using your configured `ADMIN_DEMO_EMAIL` and `ADMIN_DEMO_PASSWORD`.

2. **Toggling Soaking Bathtubs & Bathroom Fixtures in Live 3D:**
   - Under **Rooms, Bathrooms & Rates**, locate any unit (e.g., Room `101 · L01`).
   - Click `Shower Only` / `Enabled (In 3D)` under **Bathtub in 3D** or `Single Basin` / `Double Basin` under **Double Vanity**.
   - Changes persist in SQLite immediately — reloading `/` in **Room Tour** shows/removes the 3D bathtub geometry and updates camera preset buttons automatically.

3. **Blocking Dates for Renovations or Private Events:**
   - Open **Availability Blocks**, select the target room and `[startDate, endDate]`, provide an operational reason, and click **Create Availability Block**. Those dates are immediately excluded from `/api/availability`.

4. **Managing Reservations & Refunds:**
   - Open **Reservations & Audit Logs** to view live stays, issue operational cancellations, or trigger sandbox refunds while inspecting audit trail history.
