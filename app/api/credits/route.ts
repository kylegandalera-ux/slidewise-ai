import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const decoded = await adminAuth.verifyIdToken(token);
  const userSnap = await adminDb.collection("users").doc(decoded.uid).get();
  const transactions = await adminDb
    .collection("creditTransactions")
    .where("userId", "==", decoded.uid)
    .orderBy("createdAt", "desc")
    .limit(25)
    .get();

  return NextResponse.json({
    user: userSnap.data(),
    transactions: transactions.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  });
}
