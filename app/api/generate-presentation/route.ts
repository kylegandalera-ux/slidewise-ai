import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { calculateCreditCost } from "@/lib/credits";
import { generatePresentationSchema } from "@/lib/validation";
import { generatePresentationWithAI } from "@/services/aiService";

export async function POST(request: Request) {
  // Production rate limiting should be enforced here with Upstash Redis, Firebase App Check, Cloud Functions, or middleware.
  // Add abuse detection for repeated failed generations, prompt spam, and suspicious account activity.
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const parsed = generatePresentationSchema.parse(await request.json());
    const requiredCredits = calculateCreditCost(parsed.slideCount, "generate_presentation");
    const userRef = adminDb.collection("users").doc(decoded.uid);

    await adminDb.runTransaction(async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const creditsBalance = Number(userSnap.data()?.creditsBalance ?? 0);
      if (!userSnap.exists) throw new Error("User profile not found.");
      if (creditsBalance < requiredCredits) throw new Error("Insufficient credits.");

      transaction.update(userRef, {
        creditsBalance: creditsBalance - requiredCredits,
        updatedAt: FieldValue.serverTimestamp()
      });
    });

    const generated = await generatePresentationWithAI(parsed, decoded.uid);
    const presentationRef = await adminDb.collection("presentations").add({
      ...generated,
      userId: decoded.uid,
      status: "draft",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });

    await adminDb.collection("creditTransactions").add({
      userId: decoded.uid,
      presentationId: presentationRef.id,
      actionType: "generate_presentation",
      creditsUsed: requiredCredits,
      creditsAdded: 0,
      description: `Generated ${parsed.slideCount}-slide presentation: ${parsed.topic}`,
      createdAt: FieldValue.serverTimestamp()
    });

    return NextResponse.json({
      presentation: {
        id: presentationRef.id,
        ...generated
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to generate presentation.";
    const status = message.includes("Insufficient") ? 402 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
