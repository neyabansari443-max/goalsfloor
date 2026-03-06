function escapeHtml(value) {
  if (value === null || value === undefined || value === '') return '-';

  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildLeadEmailHtml({ name, email, phone, message, interest }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeMessage = escapeHtml(message);
  const safeInterest = escapeHtml(interest);

  return `
    <html lang="en">
      <body style="background-color:#000000;margin:0;padding:0;font-family:'Times New Roman',serif;">
        <table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color:#000000;padding:40px 16px;">
          <tr>
            <td align="center">
              <table align="center" width="600" border="0" cellpadding="0" cellspacing="0" style="background-color:#111111;border:2px solid #D4AF37;border-radius:4px;max-width:600px;overflow:hidden;">
                <tr>
                  <td align="center" style="padding:30px 0 10px 0;border-bottom:1px solid #333;">
                    <h1 style="color:#D4AF37;margin:0;font-size:32px;letter-spacing:4px;text-transform:uppercase;font-weight:normal;">GOALS FLOORS</h1>
                    <p style="color:#888888;font-size:10px;text-transform:uppercase;letter-spacing:2px;margin-top:5px;">Exclusive Interior Inquiry</p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:20px 40px;color:#cccccc;font-size:16px;font-style:italic;">
                    &quot;New request for premium consultation.&quot;
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 40px 20px 40px;">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="30%" style="padding:12px 0;color:#D4AF37;font-size:14px;text-transform:uppercase;border-bottom:1px solid #222;">Name</td>
                        <td style="padding:12px 0;color:#ffffff;font-size:16px;border-bottom:1px solid #222;">${safeName}</td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0;color:#D4AF37;font-size:14px;text-transform:uppercase;border-bottom:1px solid #222;">Phone</td>
                        <td style="padding:12px 0;color:#ffffff;font-size:20px;font-weight:bold;border-bottom:1px solid #222;">
                          <a href="tel:${safePhone}" style="color:#ffffff;text-decoration:none;">${safePhone}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0;color:#D4AF37;font-size:14px;text-transform:uppercase;border-bottom:1px solid #222;">Email</td>
                        <td style="padding:12px 0;color:#aaaaaa;font-size:14px;border-bottom:1px solid #222;">${safeEmail}</td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0;color:#D4AF37;font-size:14px;text-transform:uppercase;">Interest</td>
                        <td style="padding:12px 0;">
                          <span style="background-color:#222;color:#D4AF37;padding:6px 12px;border:1px solid #D4AF37;font-size:12px;letter-spacing:1px;display:inline-block;">${safeInterest}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 40px 40px 40px;">
                    <div style="background-color:#1a1a1a;padding:20px;border-left:4px solid #D4AF37;color:#dddddd;font-size:14px;line-height:1.6;">
                      &quot;${safeMessage}&quot;
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="background-color:#000000;padding:15px;color:#444444;font-size:10px;letter-spacing:1px;">
                    AUTOMATED SYSTEM • GOALS FLOORS GURUGRAM
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}
