"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "@/lib/firebaseClient";
import type { Presentation } from "@/types/presentation";

export async function listUserPresentations(userId: string) {
  const q = query(collection(db, "presentations"), where("userId", "==", userId), orderBy("updatedAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() })) as Presentation[];
}

export async function getPresentation(id: string) {
  const snapshot = await getDoc(doc(db, "presentations", id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as Presentation;
}

export async function createPresentation(data: Omit<Presentation, "id">) {
  const ref = await addDoc(collection(db, "presentations"), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return ref.id;
}

export async function updatePresentation(id: string, data: Partial<Presentation>) {
  await updateDoc(doc(db, "presentations", id), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

export async function deletePresentation(id: string) {
  await deleteDoc(doc(db, "presentations", id));
}
