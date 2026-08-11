import { Resend } from "resend";

export async function POST(request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const {
      to,
      childName,
      guardian,
      dob,
      dateObserved,
      mobile,
      email,
      ageGroup,
      categories,
      redFlagsChecked,
      totalChecked,
      totalItems,
      notes,
    } = body;

    if (!to) {
      return Response.json({ error: "Email address is required" }, { status: 400 });
    }

    // Red flags section
    const redFlagsHtml =
      redFlagsChecked && redFlagsChecked.length > 0
        ? `<div style="background:#fff1f2;border:1px solid #fecdd3;border-radius:12px;padding:20px;margin:20px 0;">
            <h3 style="color:#be123c;margin:0 0 12px 0;font-size:16px;">&#9888; Developmental Red Flags Noted (${redFlagsChecked.length})</h3>
            <ul style="margin:0;padding-left:20px;color:#9f1239;">
              ${redFlagsChecked.map((f) => `<li style="margin-bottom:6px;font-size:14px;">${f}</li>`).join("")}
            </ul>
            <p style="margin:12px 0 0 0;font-size:13px;color:#be123c;font-weight:600;">Please consult a pediatrician or child development specialist.</p>
          </div>`
        : "";

    // Milestones section
    const categoriesHtml =
      categories && categories.filter((c) => c.observedItems && c.observedItems.length > 0).length > 0
        ? categories
            .filter((cat) => cat.observedItems && cat.observedItems.length > 0)
            .map(
              (cat) => `<div style="margin-bottom:16px;">
                <h4 style="margin:0 0 8px 0;color:#1e40af;font-size:14px;font-weight:700;">${cat.icon} ${cat.title}</h4>
                <ul style="margin:0;padding-left:18px;">
                  ${cat.observedItems.map((item) => `<li style="margin-bottom:4px;font-size:13px;color:#374151;">&#10003; ${item}</li>`).join("")}
                </ul>
              </div>`
            )
            .join("")
        : "<p style='color:#6b7280;font-size:14px;'>No milestone items were checked.</p>";

    // Notes section
    const notesHtml = notes
      ? `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:20px 0;">
          <h4 style="margin:0 0 8px 0;font-size:14px;color:#374151;font-weight:700;">Additional Observations</h4>
          <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;">${notes}</p>
        </div>`
      : "";

    const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="background:linear-gradient(135deg,#1d4ed8,#0056FF);border-radius:16px 16px 0 0;padding:32px 28px;text-align:center;">
      <p style="margin:0 0 4px 0;font-size:11px;font-weight:700;letter-spacing:2px;color:#93c5fd;text-transform:uppercase;">InclusivAll</p>
      <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;">Developmental Checklist Report</h1>
      <p style="margin:8px 0 0 0;font-size:14px;color:#bfdbfe;">Age Group: ${ageGroup}</p>
    </div>
    <div style="background:#ffffff;padding:24px 28px;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;width:40%;">Child's Name</td><td style="padding:8px 12px;font-size:14px;color:#111827;font-weight:700;">${childName || "-"}</td></tr>
        <tr><td style="padding:8px 12px;font-size:12px;color:#6b7280;font-weight:600;">Date of Birth</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${dob || "-"}</td></tr>
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;">Parent / Guardian</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${guardian || "-"}</td></tr>
        <tr><td style="padding:8px 12px;font-size:12px;color:#6b7280;font-weight:600;">Mobile Number</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${mobile || "-"}</td></tr>
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;">Email Address</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${email || "-"}</td></tr>
        <tr><td style="padding:8px 12px;font-size:12px;color:#6b7280;font-weight:600;">Date Observed</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${dateObserved || "-"}</td></tr>
      </table>
      <div style="margin:20px 0;padding:16px;background:#eff6ff;border-radius:12px;border:1px solid #bfdbfe;text-align:center;">
        <p style="margin:0;font-size:28px;font-weight:900;color:#1d4ed8;">${totalChecked} <span style="font-size:16px;color:#6b7280;">/ ${totalItems}</span></p>
        <p style="margin:4px 0 0 0;font-size:12px;color:#6b7280;font-weight:600;">Items Observed</p>
      </div>
      ${redFlagsHtml}
      <h3 style="margin:20px 0 12px 0;font-size:16px;color:#111827;font-weight:800;border-bottom:2px solid #e2e8f0;padding-bottom:8px;">Milestones Observed</h3>
      ${categoriesHtml}
      ${notesHtml}
    </div>
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:0 0 16px 16px;padding:16px 28px;">
      <p style="margin:0;font-size:12px;color:#92400e;line-height:1.6;">
        <strong>Important:</strong> This report is generated using the InclusivAll Developmental Checklist tool (adapted from Developmental Checklists Birth to Five, First Look &amp; Early Childhood Direction Center, 2006). It is <strong>not a medical diagnosis</strong>. Please consult a qualified specialist for professional evaluation.
      </p>
    </div>
    <p style="text-align:center;font-size:11px;color:#94a3b8;margin:16px 0 0 0;">Sent via InclusivAll</p>
  </div>
</body>
</html>`;

    const { data, error } = await resend.emails.send({
      from: "InclusivAll Checklist <onboarding@resend.dev>",
      to: [to],
      subject: `Developmental Checklist Report - ${childName || "Child"} (${ageGroup})`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("API error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
