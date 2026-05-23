import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebaseAdmin";
import { sanitizeText } from "@/lib/sanitize";
import { createUserProfileIfMissing } from "@/services/firebaseUserService";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const decoded = await adminAuth.verifyIdToken(token);
  const body = await request.json();
  const fullName = sanitizeText(body.fullName || decoded.name || "SlideWise User", 120);

  await createUserProfileIfMissing({
    uid: decoded.uid,
    fullName,
    email: decoded.email || ""
  });

  return NextResponse.json({ ok: true });
}
