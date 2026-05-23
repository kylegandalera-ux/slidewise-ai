import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";

export async function createUserProfileIfMissing(input: {
  uid: string;
  fullName: string;
  email: string;
}) {
  const userRef = adminDb.collection("users").doc(input.uid);
  const snapshot = await userRef.get();
  if (snapshot.exists) return;

  const resetAt = Timestamp.fromDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));

  await userRef.set({
    uid: input.uid,
    fullName: input.fullName,
    email: input.email,
    plan: "free",
    subscriptionStatus: "inactive",
    creditsBalance: 5,
    monthlyCreditLimit: 5,
    creditsResetAt: resetAt,
    role: "user",
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp()
  });
}
