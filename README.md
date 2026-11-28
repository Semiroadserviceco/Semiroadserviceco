# Semi Road Service website

Website for Semi Road Service, mobile semi truck repair in Colorado. Live at https://semiroadserviceco.com (GitHub Pages).

- `index.html`: the public site, with the "Request help" form.
- `admin.html`: the owner's private job list (sign-in required) where jobs are marked on the way or done, and invoices are emailed.
- `config.js`: the Supabase project URL and public key that connect both pages to the database.
- `supabase/schema.sql`: database tables and security rules.
- `supabase/functions/submit-request`: saves a new request and emails the owner.
- `supabase/functions/send-invoice`: marks a job done and emails the invoice through Resend.
- `.github/workflows/deploy-functions.yml`: uploads the functions to Supabase on every change.
- `SETUP.md`: one-time setup steps for Supabase and Resend.

Phone number, service area and services on the public site are placeholders until confirmed.
