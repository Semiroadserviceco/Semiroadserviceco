// Called from the owner's job list when a job is finished.
// Saves the invoice lines, marks the job done and emails the invoice.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import { BUSINESS, clean, corsHeaders, esc, json, money, sendEmail } from "../_shared/common.ts";

type Line = { description: string; qty: number; unit_price: number; taxable: boolean };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // 1. Only the signed-in owner may send invoices.
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: userData } = await admin.auth.getUser(token);
  const email = userData?.user?.email?.toLowerCase();
  if (!email) return json(req, { error: "Please sign in again." }, 401);
  const { data: ownerRow } = await admin.from("owners").select("email").ilike("email", email).maybeSingle();
  if (!ownerRow) return json(req, { error: "This account isn't allowed to send invoices." }, 403);

  // 2. Read and check the invoice.
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(req, { error: "Could not read the invoice." }, 400);
  }
  const jobId = Number(body.job_id);
  const taxRate = Math.min(Math.max(Number(body.tax_rate) || 0, 0), 20);
  const lines: Line[] = (Array.isArray(body.lines) ? body.lines : [])
    .map((l: Record<string, unknown>) => ({
      description: clean(l.description, 200),
      qty: Math.round((Number(l.qty) || 0) * 100) / 100,
      unit_price: Math.round((Number(l.unit_price) || 0) * 100) / 100,
      taxable: Boolean(l.taxable),
    }))
    .filter((l) => l.description && l.qty > 0);
  if (!jobId) return json(req, { error: "Missing job." }, 400);
  if (!lines.length) return json(req, { error: "Add at least one line with a description and quantity." }, 400);

  const { data: job, error: jobErr } = await admin.from("jobs").select("*").eq("id", jobId).single();
  if (jobErr || !job) return json(req, { error: "Job not found." }, 404);

  const subtotal = lines.reduce((s, l) => s + l.qty * l.unit_price, 0);
  const taxable = lines.filter((l) => l.taxable).reduce((s, l) => s + l.qty * l.unit_price, 0);
  const tax = Math.round(taxable * taxRate) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  let invoiceNumber: string = job.invoice_number;
  if (!invoiceNumber) {
    const { data: num, error: numErr } = await admin.rpc("next_invoice_number");
    if (numErr) return json(req, { error: "Could not create an invoice number." }, 500);
    invoiceNumber = num as string;
  }

  // 3. Save it and mark the job done.
  const { error: updErr } = await admin.from("jobs").update({
    status: "done",
    invoice_number: invoiceNumber,
    invoice_lines: lines,
    tax_rate: taxRate,
    invoice_total: total,
    owner_notes: clean(body.notes, 1000) || job.owner_notes,
  }).eq("id", jobId);
  if (updErr) return json(req, { error: "Could not save the invoice." }, 500);

  if (!job.billing_email) {
    return json(req, { ok: true, invoice_number: invoiceNumber, total, emailed: false,
      message: "Saved and marked done, but this job has no billing email, so nothing was sent." });
  }

  // 4. Email the invoice.
  const date = new Date().toLocaleDateString("en-US", { timeZone: "America/Denver", year: "numeric", month: "long", day: "numeric" });
  const html = invoiceHtml({ job, lines, subtotal, tax, taxRate, total, invoiceNumber, date, notes: clean(body.notes, 1000) });
  try {
    await sendEmail({
      to: [job.billing_email],
      bcc: Deno.env.get("OWNER_EMAIL") ? [Deno.env.get("OWNER_EMAIL")!] : undefined,
      replyTo: Deno.env.get("OWNER_EMAIL") ?? undefined,
      subject: `Invoice ${invoiceNumber} from ${BUSINESS.name}${job.unit_number ? ` (unit ${job.unit_number})` : ""}`,
      html,
    });
  } catch (e) {
    console.error(e);
    return json(req, { ok: false, invoice_number: invoiceNumber, total, emailed: false,
      error: "The invoice was saved, but the email didn't send. Try Send again in a minute." }, 502);
  }
  await admin.from("jobs").update({ invoice_sent_at: new Date().toISOString() }).eq("id", jobId);

  return json(req, { ok: true, invoice_number: invoiceNumber, total, emailed: true, to: job.billing_email });
});

function invoiceHtml(p: {
  job: Record<string, string>; lines: Line[]; subtotal: number; tax: number; taxRate: number;
  total: number; invoiceNumber: string; date: string; notes: string;
}): string {
  const j = p.job;
  const info = [
    ["Company", j.company], ["Driver", j.driver_name], ["Truck unit", j.unit_number],
    ["Location", [j.highway, j.location].filter(Boolean).join(", ")], ["PO number", j.po_number],
    ["Job number", String(j.id)],
  ].filter(([, v]) => v);
  const cell = "padding:8px;border-bottom:1px solid #ddd";
  return `<div style="font-family:Arial,Helvetica,sans-serif;color:#1b1e22;max-width:640px">
  <table width="100%"><tr>
    <td><div style="font-size:22px;font-weight:bold;text-transform:uppercase">${esc(BUSINESS.name)}</div>
      <div style="color:#5d636b">Mobile semi truck repair<br>${esc(BUSINESS.address)}<br>${esc(BUSINESS.phone)} · ${esc(BUSINESS.website)}</div></td>
    <td align="right" valign="top"><div style="font-size:22px;font-weight:bold">INVOICE</div>
      <div>${esc(p.invoiceNumber)}<br>${esc(p.date)}</div></td>
  </tr></table>
  <hr style="border:0;border-top:4px solid #f2a900;margin:16px 0">
  <table cellpadding="3">${info.map(([k, v]) => `<tr><td style="color:#5d636b">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>
  <table width="100%" style="border-collapse:collapse;margin-top:16px">
    <tr style="background:#f3f2ee"><th align="left" style="${cell}">Description</th><th align="right" style="${cell}">Qty</th><th align="right" style="${cell}">Price</th><th align="right" style="${cell}">Amount</th></tr>
    ${p.lines.map((l) => `<tr><td style="${cell}">${esc(l.description)}${l.taxable ? " *" : ""}</td><td align="right" style="${cell}">${l.qty}</td><td align="right" style="${cell}">${money(l.unit_price)}</td><td align="right" style="${cell}">${money(l.qty * l.unit_price)}</td></tr>`).join("")}
    <tr><td colspan="3" align="right" style="padding:8px">Subtotal</td><td align="right" style="padding:8px">${money(p.subtotal)}</td></tr>
    ${p.tax > 0 ? `<tr><td colspan="3" align="right" style="padding:8px">Sales tax ${p.taxRate}% on parts (*)</td><td align="right" style="padding:8px">${money(p.tax)}</td></tr>` : ""}
    <tr><td colspan="3" align="right" style="padding:8px;font-size:18px"><b>Total due</b></td><td align="right" style="padding:8px;font-size:18px"><b>${money(p.total)}</b></td></tr>
  </table>
  ${p.notes ? `<p><b>Notes:</b> ${esc(p.notes)}</p>` : ""}
  <p style="color:#5d636b">Questions about this invoice? Reply to this email or call ${esc(BUSINESS.phone)}.<br>Thank you for choosing ${esc(BUSINESS.name)}.</p>
</div>`;
}
