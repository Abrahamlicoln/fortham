/**
 * Builds a branded HTML email for registration confirmation.
 *
 * Inspired by the Goloko-style reference: blue gradient header,
 * white detail card, CTA button, footer with contact + copyright.
 */
export function buildRegistrationEmail({
  fullName,
  type,
  email,
  phone,
  organisation,
  data,
}: {
  fullName: string;
  type: string;
  email: string;
  phone: string;
  organisation: string | null;
  data: Record<string, string>;
}) {
  const typeLabel =
    type.charAt(0).toUpperCase() + type.slice(1) + " Registration";

  // Build the detail rows from the submitted data
  const detailRows = Object.entries(data)
    .filter(([, v]) => v && typeof v === "string" && v.trim())
    .map(
      ([key, val]) =>
        `<tr>
          <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">${formatLabel(key)}</td>
          <td style="padding:10px 16px;color:#202325;font-size:13px;font-weight:600;border-bottom:1px solid #f4f4f5;">${escapeHtml(val)}</td>
        </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- HEADER -->
        <tr>
          <td style="background:linear-gradient(135deg,#0072BC 0%,#40ABE1 100%);padding:40px 32px 32px;text-align:center;">
            <img src="https://forthameducationexhibition.com/logo.png" alt="Fortham" width="120" style="display:inline-block;margin-bottom:16px;" />
            <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:800;letter-spacing:-0.3px;">
              Registration Confirmed 🎉
            </h1>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="background:#ffffff;padding:32px;">
            <p style="margin:0 0 8px;font-size:16px;color:#202325;font-weight:700;">
              Hello ${escapeHtml(fullName)},
            </p>
            <p style="margin:0 0 24px;font-size:14px;color:#52525b;line-height:1.7;">
              Thank you for registering for the <strong>Fortham National Education and Book Exhibition 2026</strong>.
              Your <strong style="color:#D92F20;">${escapeHtml(typeLabel)}</strong> has been received successfully.
              Below is a summary of your registration details.
            </p>

            <!-- STATUS BADGE -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
              <tr>
                <td style="padding:12px 16px;background:#f0fdf4;border-radius:8px;">
                  <span style="color:#16a34a;font-weight:700;font-size:13px;">✅ Status: Confirmed</span>
                </td>
              </tr>
            </table>

            <!-- DETAILS TABLE -->
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
              <tr style="background:#fafafa;">
                <td colspan="2" style="padding:12px 16px;font-size:14px;font-weight:700;color:#202325;border-bottom:1px solid #e4e4e7;">
                  Registration Details
                </td>
              </tr>
              <tr>
                <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">Type</td>
                <td style="padding:10px 16px;color:#D92F20;font-size:13px;font-weight:700;border-bottom:1px solid #f4f4f5;">${escapeHtml(typeLabel)}</td>
              </tr>
              <tr>
                <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">Full Name</td>
                <td style="padding:10px 16px;color:#202325;font-size:13px;font-weight:600;border-bottom:1px solid #f4f4f5;">${escapeHtml(fullName)}</td>
              </tr>
              <tr>
                <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">Email</td>
                <td style="padding:10px 16px;color:#202325;font-size:13px;font-weight:600;border-bottom:1px solid #f4f4f5;">${escapeHtml(email)}</td>
              </tr>
              <tr>
                <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">Phone</td>
                <td style="padding:10px 16px;color:#202325;font-size:13px;font-weight:600;border-bottom:1px solid #f4f4f5;">${escapeHtml(phone)}</td>
              </tr>
              ${
                organisation
                  ? `<tr>
                <td style="padding:10px 16px;color:#71717a;font-size:13px;border-bottom:1px solid #f4f4f5;white-space:nowrap;">Organisation</td>
                <td style="padding:10px 16px;color:#202325;font-size:13px;font-weight:600;border-bottom:1px solid #f4f4f5;">${escapeHtml(organisation)}</td>
              </tr>`
                  : ""
              }
              ${detailRows}
            </table>

            <!-- CTA BUTTON -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">
              <tr>
                <td align="center">
                  <a href="https://forthameducationexhibition.com"
                     style="display:inline-block;background:linear-gradient(135deg,#0072BC,#40ABE1);color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:14px 36px;border-radius:50px;">
                    Visit Our Website
                  </a>
                </td>
              </tr>
            </table>

            <p style="margin:28px 0 0;text-align:center;font-size:15px;color:#202325;font-weight:700;">
              Thank you for choosing Fortham 2026!
            </p>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#fafafa;padding:24px 32px;text-align:center;border-top:1px solid #e4e4e7;">
            <p style="margin:0 0 8px;font-size:12px;color:#71717a;line-height:1.6;">
              Questions or concerns? Get in touch with us at
              <a href="mailto:forthameducationexhibition@gmail.com" style="color:#0072BC;text-decoration:none;font-weight:600;">
                forthameducationexhibition@gmail.com
              </a>
            </p>
            <p style="margin:0 0 8px;font-size:12px;color:#71717a;">
              📍 Novare Central Mall, Wuse Zone 5, Abuja &nbsp;·&nbsp; 📞 07077771494
            </p>
            <p style="margin:0;font-size:11px;color:#a1a1aa;">
              © 2026 Fortham Publishers Limited. All rights reserved.
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/** Convert camelCase field names to readable labels */
function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

/** Basic HTML entity escaping */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
