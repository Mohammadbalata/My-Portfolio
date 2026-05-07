import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { getResend } from "@/lib/resend";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !from) {
    return NextResponse.json(
      { error: "Email is not configured on the server." },
      { status: 500 },
    );
  }

  const { name, email, projectType, budget, message } = parsed.data;

  const subject = `New inquiry from ${name} — ${projectType}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${projectType}`,
    budget ? `Budget: ${budget}` : null,
    "",
    "Message:",
    message,
  ].filter(Boolean);
  const text = lines.join("\n");
  const html = `
    <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.55; color: #0a0a0a;">
      <h2 style="margin: 0 0 12px;">New portfolio inquiry</h2>
      <p style="margin: 0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 4px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 4px;"><strong>Project type:</strong> ${escapeHtml(projectType)}</p>
      ${budget ? `<p style="margin: 0 0 4px;"><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
      <p style="margin: 16px 0 4px;"><strong>Message:</strong></p>
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const resend = getResend();
    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });
    if (result.error) {
      console.error("Resend error", result.error);
      return NextResponse.json(
        { error: "Could not send your message. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route failure", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 },
    );
  }
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
