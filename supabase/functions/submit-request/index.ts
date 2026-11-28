// Receives a help request from the website form, saves it as a new job,
// and emails the owner right away.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { BUSINESS, clean, corsHeaders, esc, isEmail, json, sendEmail } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST" }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(req, { error: "Could not read the form." }, 400);
  }

  // Spam trap: real people never fill in the hidden "website" field.
  if (clean(body.website)) return json(req, { ok: true });

  const job = {
    driver_name: clean(body.name, 120),
    driver_phone: clean(body.phone, 40),
    company: clean(body.company, 160),
    unit_number: clean(body.unit, 40),
    highway: clean(body.highway, 80),
    location: clean(body.mile, 200),
    problem: clean(body.problem, 80),
    details: clean(body.details, 2000),
    billing_email: clean(body.email, 200).toLowerCase(),
    po_number: clean(body.po, 60),
  };

  const missing: string[] = [];
  if (!job.driver_phone) missing.push("driver phone");
  if (!job.location) missing.push("mile marker or place");
  if (missing.length) return json(req, { error: `Please add your ${missing.join(" and ")}.` }, 400);
  if (job.billing_email && !isEmail(job.billing_email)) {
    return json(req, { error: "The billing email doesn't look right. Please check it." }, 400);
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await db.from("jobs").insert(job).select("id").single();
  if (error) {
    console.error(error);
    return json(req, { error: "We couldn't save your request. Please call us instead." }, 500);
  }

  const owner = Deno.env.get("OWNER_EMAIL");
  if (owner) {
    const rows = [
      ["Driver", job.driver_name], ["Phone", job.driver_phone], ["Company", job.company],
      ["Unit", job.unit_number], ["Highway", job.highway], ["Location", job.location],
      ["Problem", job.problem], ["Details", job.details], ["Billing email", job.billing_email],
      ["PO", job.po_number],
    ].filter(([, v]) => v);
    try {
      await sendEmail({
        to: [owner],
        subject: `New job #${data.id}: ${job.problem || "Help request"} at ${job.highway} ${job.location}`,
        html: `<h2>New help request #${data.id}</h2>
          <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif">
          ${rows.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}
          </table>
          <p>Call the driver: <b>${esc(job.driver_phone)}</b></p>
          <p><a href="https://${BUSINESS.website}/admin.html">Open your job list</a></p>`,
      });
    } catch (e) {
      // The job is saved even if the alert email fails; it still shows in the job list.
      console.error(e);
    }
  }

  return json(req, { ok: true, id: data.id });
});
