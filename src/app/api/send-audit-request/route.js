import { Resend } from "resend";

export async function POST(request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const { name, email, phone, orgName, orgType, message, interest } = body;

    if (!email) {
      return Response.json({ error: "Email address is required" }, { status: 400 });
    }

    const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="background:linear-gradient(135deg,#1d4ed8,#0056FF);border-radius:16px 16px 0 0;padding:32px 28px;text-align:center;">
      <p style="margin:0 0 4px 0;font-size:11px;font-weight:700;letter-spacing:2px;color:#93c5fd;text-transform:uppercase;">InclusivAll Partnerships</p>
      <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;">New Request: ${interest || "Consultation"}</h1>
    </div>
    <div style="background:#ffffff;padding:24px 28px;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;">
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;width:40%;">Name</td><td style="padding:8px 12px;font-size:14px;color:#111827;font-weight:700;">${name || "-"}</td></tr>
        <tr><td style="padding:8px 12px;font-size:12px;color:#6b7280;font-weight:600;">Email</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${email || "-"}</td></tr>
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;">Phone</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${phone || "-"}</td></tr>
        <tr><td style="padding:8px 12px;font-size:12px;color:#6b7280;font-weight:600;">Institution</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${orgName || "-"}</td></tr>
        <tr><td style="padding:8px 12px;background:#f8fafc;border-radius:8px;font-size:12px;color:#6b7280;font-weight:600;">Institution Type</td><td style="padding:8px 12px;font-size:14px;color:#374151;">${orgType || "-"}</td></tr>
      </table>
      
      ${message ? `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin:20px 0;">
        <h4 style="margin:0 0 8px 0;font-size:14px;color:#374151;font-weight:700;">Message / Requirements</h4>
        <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;white-space:pre-wrap;">${message}</p>
      </div>` : ''}
    </div>
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:0 0 16px 16px;padding:16px 28px;">
      <p style="margin:0;font-size:12px;color:#92400e;line-height:1.6;">
        This is an automated notification from the InclusivAll platform.
      </p>
    </div>
  </div>
</body>
</html>`;

    // Send the email to the person who submitted it (and you could BCC your team, but Resend free tier may restrict this).
    // Using the same approach as send-checklist.
    const { data, error } = await resend.emails.send({
      from: "InclusivAll Partnerships <onboarding@resend.dev>",
      to: [email],
      subject: `Confirmation: Your ${interest || "Consultation"} Request`,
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
