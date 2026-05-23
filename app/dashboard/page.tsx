"use client";

import { useEffect, useState } from "react";
import { AppButton } from "@/components/AppButton";
import { DashboardCard } from "@/components/DashboardCard";
import { EmptyState } from "@/components/EmptyState";
import { Footer } from "@/components/Footer";
import { LoadingState } from "@/components/LoadingState";
import { Navbar } from "@/components/Navbar";
import { PresentationCard } from "@/components/PresentationCard";
import { ProtectedPage } from "@/components/ProtectedPage";
import { useAuth } from "@/contexts/AuthContext";
import { listUserPresentations } from "@/services/presentationService";
import type { Presentation } from "@/types/presentation";

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    listUserPresentations(user.uid).then((items) => {
      setPresentations(items.slice(0, 3));
      setLoading(false);
    });
  }, [user]);

  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-navy">Welcome, {profile?.fullName || user?.displayName || "Creator"}</h1>
            <p className="mt-2 text-muted">Create, edit, and manage AI-generated presentations.</p>
          </div>
          <AppButton href="/create">Create New Presentation</AppButton>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <DashboardCard title="Current plan" value={profile?.plan || "free"} detail={profile?.subscriptionStatus || "inactive"} />
          <DashboardCard title="Credits remaining" value={String(profile?.creditsBalance ?? 0)} detail="Server-side deductions only" />
          <DashboardCard title="Monthly credit limit" value={String(profile?.monthlyCreditLimit ?? 5)} detail="Resets on your billing cycle" />
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-4">
          <AppButton href="/create" variant="secondary">Create Presentation</AppButton>
          <AppButton href="/presentations" variant="secondary">My Presentations</AppButton>
          <AppButton href="/credits" variant="secondary">Buy Credits</AppButton>
          <AppButton href="/pricing" variant="secondary">Upgrade Plan</AppButton>
        </div>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Recent presentations</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {loading ? <LoadingState /> : presentations.length ? presentations.map((item) => <PresentationCard key={item.id} presentation={item} />) : <EmptyState title="No presentations yet" description="Generate your first deck from a topic, audience, style, and tone." actionHref="/create" actionLabel="Create Presentation" />}
          </div>
        </section>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
