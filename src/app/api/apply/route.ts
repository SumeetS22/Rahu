import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import nodemailer from "nodemailer";

export interface ApplyFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  company: string;
  industry: string;
  website: string;
  goal: string;
  message: string;
}

/**
 * Append row to Google Sheet via Google Apps Script Web App URL.
 */
async function sendToGoogleSheets(data: ApplyFormData): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SCRIPT_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl.includes("YOUR_SCRIPT") || webhookUrl.includes("PASTE")) {
    console.log("[Apply API] Google Sheets webhook URL not configured, skipping");
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        company: data.company,
        industry: data.industry,
        website: data.website,
        goal: data.goal,
        message: data.message,
      }),
    });

    if (!response.ok) {
      console.error("[Apply API] Sheets webhook HTTP", response.status, await response.text());
      return false;
    }

    console.log("[Apply API] Google Sheets row appended");
    return true;
  } catch (error) {
    console.error("[Apply API] Google Sheets webhook error:", error);
    return false;
  }
}

function escapeHtml(text: string): string {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function adminEmailHtml(data: ApplyFormData): string {
  return `
    <h2>New RAHU Application</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>City:</strong> ${escapeHtml(data.city)}</p>
    <p><strong>Company:</strong> ${escapeHtml(data.company)}</p>
    <p><strong>Industry:</strong> ${escapeHtml(data.industry)}</p>
    <p><strong>Website:</strong> ${escapeHtml(data.website)}</p>
    <p><strong>Primary Goal:</strong> ${escapeHtml(data.goal)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
  `;
}

function userConfirmationHtml(data: ApplyFormData): string {
  const name = escapeHtml(data.name);
  return `
    <p>Hi ${name},</p>
    <p>Thank you for applying to join RAHU.</p>
    <p>Your application has been successfully received and is currently under review.</p>
    <p>RAHU is a curated business growth ecosystem designed for entrepreneurs and companies who are committed to building predictable growth through the right network, systems, and opportunities.</p>
    <p>Our team will review your application and connect with you within 24–48 hours.</p>
    <p>If your profile aligns with our current member ecosystem, we will guide you through the next steps.</p>
    <p>For any queries, feel free to reply to this email.</p>
    <p>Warm regards,<br>Team RAHU<br><a href="mailto:info@rahubusiness.com">info@rahubusiness.com</a></p>
  `;
}

async function sendEmailViaSmtp(data: ApplyFormData): Promise<void> {
  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || user;
  const adminEmail = process.env.ADMIN_EMAIL;
  const secure = process.env.SMTP_SECURE !== "false";

  if (!user || !pass) {
    throw new Error("SMTP_USER and SMTP_PASS are required for Hostinger email");
  }
  if (!from) {
    throw new Error("SMTP_FROM or SMTP_USER is required");
  }
  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is required");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"RAHU" <${from}>`,
    to: adminEmail,
    subject: `New RAHU Application: ${data.name}`,
    html: adminEmailHtml(data),
  });

  await transporter.sendMail({
    from: `"RAHU" <${from}>`,
    to: data.email,
    subject: "RAHU Application Received – Next Steps",
    html: userConfirmationHtml(data),
  });
}

async function sendEmailViaResend(data: ApplyFormData): Promise<void> {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const adminEmail = process.env.ADMIN_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is not configured");
  }

  const { error: adminErr } = await resend.emails.send({
    from: fromEmail,
    to: adminEmail,
    subject: `New RAHU Application: ${data.name}`,
    html: adminEmailHtml(data),
  });
  if (adminErr) throw adminErr;

  const { error: userErr } = await resend.emails.send({
    from: fromEmail,
    to: data.email,
    subject: "RAHU Application Received – Next Steps",
    html: userConfirmationHtml(data),
  });
  if (userErr) throw userErr;
}

function hasSmtpConfig(): boolean {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  return Boolean(user && pass);
}

function hasResendConfig(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data: ApplyFormData = {
      name: String(body.name ?? "").trim(),
      email: String(body.email ?? "").trim(),
      phone: String(body.phone ?? "").trim(),
      city: String(body.city ?? "").trim(),
      company: String(body.company ?? "").trim(),
      industry: String(body.industry ?? "").trim(),
      website: String(body.website ?? "").trim(),
      goal: String(body.goal ?? "").trim(),
      message: String(body.message ?? "").trim(),
    };

    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const sheetsOk = await sendToGoogleSheets(data);
    if (!sheetsOk && process.env.GOOGLE_SCRIPT_WEBHOOK_URL && !process.env.GOOGLE_SCRIPT_WEBHOOK_URL.includes("YOUR")) {
      console.warn("[Apply API] Sheet append failed; continuing with emails");
    }

    const emailReady = hasSmtpConfig() || hasResendConfig();
    const sheetsOnlyOk =
      process.env.ENABLE_SHEETS_ONLY_FALLBACK === "true" && sheetsOk;

    if (!emailReady && !sheetsOnlyOk) {
      console.error(
        "[Apply API] Email not configured. Add SMTP_USER + SMTP_PASS (Hostinger) or RESEND_API_KEY to .env — see README_APPLY_FORM.md"
      );
      return NextResponse.json(
        {
          error:
            "We couldn't send your application right now. Please try again in a moment, or email us at info@rahubusiness.com with your details.",
          code: "EMAIL_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    if (!emailReady && sheetsOnlyOk) {
      return NextResponse.json({
        success: true,
        message: "Application received. Our team will contact you soon.",
      });
    }

    if (hasSmtpConfig()) {
      await sendEmailViaSmtp(data);
    } else {
      await sendEmailViaResend(data);
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully. Check your email for confirmation.",
    });
  } catch (error) {
    console.error("[Apply API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to submit application. Please try again or email info@rahubusiness.com directly.",
      },
      { status: 500 }
    );
  }
}
