import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { email, role } = (body ?? {}) as { email?: string; role?: string };

  if (!email || typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedRole =
    typeof role === "string" && role.trim().length > 0 ? role.trim() : null;

  let supabase;
  try {
    supabase = getSupabaseAdmin();
  } catch (err) {
    // Supabase isn't configured in this environment (missing env vars).
    // Fail honestly instead of pretending the signup worked.
    return NextResponse.json(
      {
        ok: false,
        error:
          "Waitlist is temporarily unavailable — the database isn't configured on this deployment.",
      },
      { status: 503 }
    );
  }

  const { error } = await supabase
    .from("waitlist")
    .insert({ email: normalizedEmail, role: normalizedRole });

  if (error) {
    // Unique violation -> already on the list, treat as a soft success.
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, alreadyJoined: true });
    }
    console.error("Waitlist insert failed:", error.message);
    return NextResponse.json(
      { ok: false, error: "Something went wrong saving your email. Try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, alreadyJoined: false });
}
