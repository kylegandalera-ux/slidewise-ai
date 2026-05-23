"use client";

import { useCallback, useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { Footer } from "@/components/Footer";
import { LoadingState } from "@/components/LoadingState";
import { Navbar } from "@/components/Navbar";
import { PresentationCard } from "@/components/PresentationCard";
import { ProtectedPage } from "@/components/ProtectedPage";
import { useAuth } from "@/contexts/AuthContext";
import { deletePresentation, listUserPresentations } from "@/services/presentationService";
import type { Presentation } from "@/types/presentation";

export default function MyPresentationsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const presentations = await listUserPresentations(user.uid);
    setItems(presentations);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold text-navy">My Presentations</h1>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading ? <LoadingState /> : items.length ? items.map((item) => (
            <PresentationCard key={item.id} presentation={item} onDelete={async () => {
              if (!item.id) return;
              await deletePresentation(item.id);
              await load();
            }} />
          )) : <EmptyState title="No saved projects" description="Generated presentations will appear here." actionHref="/create" actionLabel="Create Presentation" />}
        </div>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
