"use client";

import Link from "next/link";
import { LogOut, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { AppButton } from "./AppButton";

export function Navbar() {
  const { user, logout, profile } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/");
  }

  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white">
            <Sparkles size={18} />
          </span>
          SlideWise AI
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          <Link href="/pricing">Pricing</Link>
          {user && <Link href="/dashboard">Dashboard</Link>}
          {user && <Link href="/presentations">My Presentations</Link>}
          {user && <Link href="/credits">Credits</Link>}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden rounded-md bg-slate-100 px-3 py-2 text-sm text-navy sm:block">
                {profile?.creditsBalance ?? 0} credits
              </span>
              <button aria-label="Log out" onClick={handleLogout} className="rounded-md p-2 text-muted hover:bg-slate-100">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <AppButton href="/login" variant="ghost">Login</AppButton>
              <AppButton href="/signup">Start Creating</AppButton>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
