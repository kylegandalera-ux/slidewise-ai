"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppButton } from "@/components/AppButton";
import { ErrorState } from "@/components/ErrorState";
import { FormField } from "@/components/FormField";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      await login(String(form.get("email")), String(form.get("password")));
      router.push("/dashboard");
    } catch {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto grid min-h-[calc(100vh-74px)] max-w-md content-center px-4 py-12">
        <form onSubmit={onSubmit} className="grid gap-5 rounded-lg border border-line bg-white p-7 shadow-soft">
          <div>
            <h1 className="text-2xl font-bold text-navy">Login</h1>
            <p className="mt-2 text-sm text-muted">Access your presentations and credits.</p>
          </div>
          {error && <ErrorState message={error} />}
          <FormField label="Email" name="email" type="email" required />
          <FormField label="Password" name="password" type="password" required />
          <AppButton disabled={loading}>{loading ? "Logging in..." : "Login"}</AppButton>
          <p className="text-sm text-muted">No account? <Link className="font-semibold text-royal" href="/signup">Sign up</Link></p>
          <p className="text-xs text-muted">Login attempt rate limiting should be enforced in production using App Check, middleware, or provider-level controls.</p>
        </form>
      </main>
    </>
  );
}
