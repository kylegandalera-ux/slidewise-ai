"use client";

import { useEffect, useState } from "react";
import { AppButton } from "@/components/AppButton";
import { DashboardCard } from "@/components/DashboardCard";
import { Footer } from "@/components/Footer";
import { LoadingState } from "@/components/LoadingState";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";
import { useAuth } from "@/contexts/AuthContext";

const packs = [
  ["₱99", "25 credits"],
  ["₱199", "60 credits"],
  ["₱499", "180 credits"]
];

export default function CreditsPage() {
  const { user, profile } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user) return;
      const token = await user.getIdToken();
      const response = await fetch("/api/credits", { headers: { Authorization: `Bearer ${token}` } });
      const data = await response.json();
      setTransactions(data.transactions || []);
      setLoading(false);
    }
    load();
  }, [user]);

  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold text-navy">Credits</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <DashboardCard title="Current credits balance" value={String(profile?.creditsBalance ?? 0)} />
          <DashboardCard title="Current plan" value={profile?.plan || "free"} />
          <DashboardCard title="Monthly reset date" value="Configured in profile" detail="Displayed after Firebase timestamp formatting is connected." />
        </div>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Extra credit packs</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {packs.map(([price, credits]) => (
              <div key={price} className="rounded-lg border border-line bg-white p-5 shadow-soft">
                <p className="text-2xl font-bold text-navy">{price}</p>
                <p className="mt-1 text-muted">{credits}</p>
                <AppButton className="mt-5 w-full" variant="secondary">Purchase</AppButton>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Credit usage history</h2>
          <div className="mt-4 overflow-hidden rounded-lg border border-line bg-white">
            {loading ? <LoadingState /> : transactions.length ? transactions.map((tx) => (
              <div key={tx.id} className="grid gap-2 border-b border-line p-4 text-sm md:grid-cols-4">
                <span className="font-semibold text-navy">{tx.actionType}</span>
                <span className="text-muted">Used: {tx.creditsUsed || 0}</span>
                <span className="text-muted">Added: {tx.creditsAdded || 0}</span>
                <span className="text-muted">{tx.description}</span>
              </div>
            )) : <p className="p-4 text-sm text-muted">No credit transactions yet.</p>}
          </div>
        </section>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
