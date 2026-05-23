import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { calculateCreditCost } from "@/lib/credits";
import { exportPptxSchema } from "@/lib/validation";

export async function POST(request: Request) {
  // Production rate limiting should be added here. PPTX export should be generated server-side with PptxGenJS.
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const parsed = exportPptxSchema.parse(await request.json());
    const requiredCredits = calculateCreditCost(0, "export_pptx");
    const userRef = adminDb.collection("users").doc(decoded.uid);
    const presentationRef = adminDb.collection("presentations").doc(parsed.presentationId);

    await adminDb.runTransaction(async (transaction) => {
      const [userSnap, presentationSnap] = await Promise.all([
        transaction.get(userRef),
        transaction.get(presentationRef)
      ]);
      if (!userSnap.exists) throw new Error("User profile not found.");
      if (!presentationSnap.exists || presentationSnap.data()?.userId !== decoded.uid) throw new Error("Presentation not found.");

      const creditsBalance = Number(userSnap.data()?.creditsBalance ?? 0);
      if (creditsBalance < requiredCredits) throw new Error("Insufficient credits.");

      transaction.update(userRef, {
        creditsBalance: creditsBalance - requiredCredits,
        updatedAt: FieldValue.serverTimestamp()
      });
      transaction.create(adminDb.collection("creditTransactions").doc(), {
        userId: decoded.uid,
        presentationId: parsed.presentationId,
        actionType: "export_pptx",
        creditsUsed: requiredCredits,
        creditsAdded: 0,
        description: "PowerPoint export placeholder",
        createdAt: FieldValue.serverTimestamp()
      });
    });

    return NextResponse.json({ status: "placeholder", message: "PowerPoint export is prepared for future PptxGenJS integration." });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to export presentation.";
    const status = message.includes("Insufficient") ? 402 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
