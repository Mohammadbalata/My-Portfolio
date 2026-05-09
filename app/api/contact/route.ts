import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { insertSubmission } from "@/lib/db";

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

  try {
    const id = await insertSubmission(parsed.data);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("Contact insert failed", err);
    return NextResponse.json(
      { error: "Could not save your message. Please try again." },
      { status: 500 },
    );
  }
}
