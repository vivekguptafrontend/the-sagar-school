import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appConst } from "@/constants/appConst";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parentName = String(body.parentName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const className = String(body.className ?? "").trim();

    if (!parentName || !phone || !className) {
      return NextResponse.json({ message: appConst.api.fieldsRequired }, { status: 400 });
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      SMTP_FROM,
      ENQUIRY_TO,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO) {
      console.error("Missing SMTP environment variables");
      return NextResponse.json(
        { message: appConst.api.emailNotConfigured },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const details = [
      ["Parent name", parentName],
      ["Phone", phone],
      ["Class", className],
    ] as const;
    const textBody = [
      "NEW ADMISSIONS ENQUIRY",
      "A visitor submitted an enquiry through The Sagar School website.",
      "",
      ...details.map(([label, value]) => `${label}: ${value}`),
      "",
      "Reply to this email to contact the parent.",
    ].join("\n");
    const detailRows = details
      .map(
        ([label, value], index) => `
          <tr style="background-color:${index % 2 === 0 ? "#fbf3ee" : "#ffffff"}">
            <td style="width:34%; padding:12px 14px; border-bottom:1px solid #eadfd8; color:#64748b; font-size:13px; font-weight:700; vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:12px 14px; border-bottom:1px solid #eadfd8; color:#201b1a; font-size:14px; line-height:1.6; overflow-wrap:anywhere; vertical-align:top;">${escapeHtml(value)}</td>
          </tr>`,
      )
      .join("");
    const htmlBody = `
      <!doctype html>
      <html lang="en">
        <body style="margin:0; padding:24px 12px; background-color:#f5f1ee; color:#201b1a; font-family:Arial, Helvetica, sans-serif;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px; border:1px solid #e8ded8; border-radius:12px; background-color:#ffffff; border-collapse:separate; overflow:hidden;">
                  <tr>
                    <td style="padding:24px 28px; background-color:#a3153a; color:#ffffff;">
                      <p style="margin:0 0 6px; color:#ffffff; font-size:12px; font-weight:700; letter-spacing:1.5px;">THE SAGAR SCHOOL</p>
                      <p style="margin:0; color:#ffffff; font-size:14px;">Admissions enquiry notification</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:26px 28px 12px;">
                      <h1 style="margin:0 0 8px; color:#201b1a; font-size:22px; line-height:1.3;">New admissions enquiry</h1>
                      <p style="margin:0; color:#64748b; font-size:14px; line-height:1.6;">A visitor submitted an enquiry through The Sagar School website. Review the details below and contact the parent.</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 28px 28px;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #eadfd8; border-collapse:collapse;">
                        ${detailRows}
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 28px; border-top:1px solid #eadfd8; color:#64748b; font-size:12px; line-height:1.6;">
                      This notification was sent from The Sagar School admissions enquiry form.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>`;

    await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: ENQUIRY_TO,
      subject: `New admissions enquiry - ${className}`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ message: appConst.api.sent });
  } catch (error) {
    console.error("Failed to send admissions enquiry", error);
    return NextResponse.json(
      { message: appConst.api.failed },
      { status: 500 },
    );
  }
}
