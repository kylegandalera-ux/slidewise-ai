import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { calculateCreditCost } from "@/lib/credits";
import type { CreditActionType } from "@/types/credits";

export async function getUserCredits(userId: string) {
  const userSnap = await adminDb.collection("users").doc(userId).get();
  const creditsBalance = Number(userSnap.data()?.creditsBalance ?? 0);
  return { creditsBalance };
}

export async function hasEnoughCredits(userId: string, requiredCredits: number) {
  const { creditsBalance } = await getUserCredits(userId);
  return creditsBalance >= requiredCredits;
}

export async function logCreditTransaction(input: {
  userId: string;
  presentationId?: string;
  actionType: CreditActionType;
  creditsUsed?: number;
  creditsAdded?: number;
  description: string;
}) {
  return adminDb.collection("creditTransactions").add({
    userId: input.userId,
    presentationId: input.presentationId ?? null,
    actionType: input.actionType,
    creditsUsed: input.creditsUsed ?? 0,
    creditsAdded: input.creditsAdded ?? 0,
    description: input.description,
    createdAt: FieldValue.serverTimestamp()
  });
}

export async function deductCredits(
  userId: string,
  amount: number,
  actionType: CreditActionType,
  description: string,
  presentationId?: string
) {
  const userRef = adminDb.collection("users").doc(userId);

  await adminDb.runTransaction(async (transaction) => {
    const userSnap = await transaction.get(userRef);
    if (!userSnap.exists) throw new Error("User profile not found.");

    const currentCredits = Number(userSnap.data()?.creditsBalance ?? 0);
    if (currentCredits < amount) {
      throw new Error("Insufficient credits.");
    }

    transaction.update(userRef, {
      creditsBalance: currentCredits - amount,
      updatedAt: FieldValue.serverTimestamp()
    });
  });

  await logCreditTransaction({
    userId,
    presentationId,
    actionType,
    creditsUsed: amount,
    description
  });
}

export async function addCredits(userId: string, amount: number, description: string) {
  const userRef = adminDb.collection("users").doc(userId);
  await userRef.update({
    creditsBalance: FieldValue.increment(amount),
    updatedAt: FieldValue.serverTimestamp()
  });

  await logCreditTransaction({
    userId,
    actionType: "purchase",
    creditsAdded: amount,
    description
  });
}

export { calculateCreditCost };
