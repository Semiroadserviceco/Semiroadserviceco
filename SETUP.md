# Turning on the request form, job list and invoices

The website is online. These steps switch on the parts that need a database and email.
Both services are free at this size. It takes about 30 to 45 minutes, once.

What you get when it's done:
- A driver fills in the form on semiroadserviceco.com, and you get an email right away.
- You open **semiroadserviceco.com/admin.html**, sign in, and see every job.
- You tap **On the way**, then **Job done: send invoice**, enter the price, and the invoice is emailed to the carrier with a copy to you.

---

## 1. Create the database (Supabase)

1. Go to **supabase.com** and click **Start your project**. Sign up with GitHub (the Semiroadserviceco account).
2. Click **New project**.
   - Name: `semi-road-service`
   - Database password: click **Generate a password** and save it somewhere safe.
   - Region: **West US** (closest to Colorado).
   - Click **Create new project** and wait a minute or two.

## 2. Set up the tables

1. In the left menu, click **SQL Editor**, then **New query**.
2. Open `supabase/schema.sql` in this repository, copy all of it, and paste it in.
3. At the very bottom, replace `YOUR-EMAIL@example.com` with the email you'll sign in with.
4. Click **Run**. It should say "Success".

## 3. Allow sign-in on your website

1. Left menu: **Authentication** > **URL Configuration**.
2. **Site URL:** `https://semiroadserviceco.com`
3. Under **Redirect URLs**, click **Add URL** and add `https://semiroadserviceco.com/admin.html`
4. Click **Save**.

## 4. Set up email (Resend)

1. Go to **resend.com** and sign up (free).
2. Click **Domains** > **Add Domain**, type `semiroadserviceco.com`, click **Add**.
3. Resend shows 3 or 4 records (types MX and TXT). Add each one in **Namecheap > Domain List > Manage > Advanced DNS > Add New Record**, copying the Type, Host/Name and Value exactly.
   - For Host, Namecheap wants only the part before `.semiroadserviceco.com` (for example `send` or `resend._domainkey`).
   - Don't touch the GitHub records you already added.
4. Back in Resend, click **Verify DNS Records**. It can take up to an hour to turn green.
5. Click **API Keys** > **Create API Key**, name it `semi-road-service`, choose **Sending access**, and copy the key (it starts with `re_`).

## 5. Give the functions their settings

In Supabase: **Edge Functions** > **Secrets** (or **Project Settings > Edge Functions**). Add these:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | the `re_...` key from step 4 |
| `OWNER_EMAIL` | the email where you want new job alerts and invoice copies |
| `EMAIL_FROM` | `Semi Road Service <invoices@semiroadserviceco.com>` |
| `BUSINESS_PHONE` | your business phone, like `(720) 555-0142` |
| `BUSINESS_ADDRESS` | city and state shown on invoices, like `Denver, CO` |

## 6. Let GitHub upload the functions

1. In Supabase, click your profile picture (top right) > **Account preferences** > **Access Tokens** > **Generate new token**. Name it `github`. Copy it.
2. In Supabase, open **Project Settings** > **General** and copy the **Project ID** (about 20 letters).
3. On GitHub, open this repository > **Settings** > **Secrets and variables** > **Actions** > **New repository secret**. Add two:
   - `SUPABASE_ACCESS_TOKEN` = the token from step 1
   - `SUPABASE_PROJECT_REF` = the Project ID from step 2
4. Open the **Actions** tab > **Deploy Supabase functions** > **Run workflow**. It should finish with a green check.

## 7. Connect the website

1. In Supabase: **Project Settings** > **API**. Copy the **Project URL** and the **anon public** key.
2. Send both to Claude, or edit `config.js` in this repository and paste them in.
   (The anon key is meant to be public. Never share the **service_role** key or your access token with anyone.)

## 8. Test it

1. On your phone, open semiroadserviceco.com and send a test request with your own email as the billing email.
2. Check that you got the "New job" email.
3. Open semiroadserviceco.com/admin.html, sign in with the emailed link, and open the job.
4. Tap **Job done: send invoice**, enter a price, and send. You should get the invoice by email.
5. Cancel the test job afterwards.
