"use client";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";
import { useAuth } from "@/contexts/AuthContext";

export default function AccountSettingsPage() {
  const { user, profile } = useAuth();
  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold text-navy">Account Settings</h1>
        <div className="mt-6 grid gap-4 rounded-lg border border-line bg-white p-6 shadow-soft">
          <div>
            <p className="text-sm font-semibold text-muted">Full name</p>
            <p className="mt-1 text-navy">{profile?.fullName || user?.displayName}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-muted">Email</p>
            <p className="mt-1 text-navy">{profile?.email || user?.email}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-muted">Role</p>
            <p className="mt-1 text-navy">{profile?.role || "user"}</p>
          </div>
        </div>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
