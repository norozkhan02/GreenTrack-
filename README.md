# GreenTrack

A bus tracking application with passenger, driver, and administrator portals backed by Supabase.

## Backend

- Supabase project: `GreenTrack`
- Region: Mumbai (`ap-south-1`)
- Project reference: `ygjpekrajmwfhgkrbwif`
- Browser code uses a Supabase publishable key in `assets/supabase.js`. Never expose a service-role or secret key.

## Portals

- `/passenger/`: account creation/sign-in, active routes, bus list, live map and Realtime location refresh.
- `/driver/`: driver sign-in, assigned bus, trip start/end and GPS publishing.
- `/admin/`: admin sign-in, bus/route creation, driver assignment and fleet overview.

## First administrator

1. Create an account through the passenger portal using the email that should own the administrator account.
2. Confirm the email if confirmation is enabled.
3. In Supabase Dashboard → SQL Editor, run this statement with the exact email:

```sql
update public.profiles p
set role = 'admin'
from auth.users u
where u.id = p.id and lower(u.email) = lower('YOUR_ADMIN_EMAIL');
```

4. Sign in at `/admin/`.

New accounts always receive the passenger role. Role promotion is deliberately not exposed in browser forms.

## Driver onboarding

1. The driver creates an account through the passenger portal.
2. An administrator assigns the driver role in Supabase SQL Editor:

```sql
update public.profiles p
set role = 'driver'
from auth.users u
where u.id = p.id and lower(u.email) = lower('DRIVER_EMAIL');
```

3. An administrator creates a bus and assigns it to that driver in the admin portal.

## GPS and live updates

- GPS sharing requires browser permission and HTTPS.
- A driver must be assigned to a bus and start a trip before publishing GPS.
- Passengers can see locations for active buses. The bus location table is included in Supabase Realtime.

## Security

- Row Level Security is enabled for all public tables.
- Public users can read active bus and route information and live bus locations.
- Drivers can publish locations only for their assigned buses.
- Admin-only bus, route, and assignment changes are protected by RLS.
- Authenticated users can update only their own name and phone, not their role.
- Keep database passwords and service-role/secret keys out of GitHub.

## Deployment

The repository is a static site suitable for GitHub Pages. Configure GitHub Pages to publish the repository from the desired branch and folder. The root page redirects to `passenger/index.html`.
