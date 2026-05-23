"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppButton } from "@/components/AppButton";
import { ErrorState } from "@/components/ErrorState";
import { FormField } from "@/components/FormField";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      await signup({
        fullName: String(form.get("fullName")),
        email: String(form.get("email")),
        password: String(form.get("password"))
      });
      router.push("/dashboard");
    } catch {
      setError("Unable to create account. Check your details and Firebase settings.");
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
            <h1 className="text-2xl font-bold text-navy">Create your account</h1>
            <p className="mt-2 text-sm text-muted">New users start on the Free plan with 5 credits.</p>
          </div>
          {error && <ErrorState message={error} />}
          <FormField label="Full name" name="fullName" required />
          <FormField label="Email" name="email" type="email" required />
          <FormField label="Password" name="password" type="password" minLength={6} required />
          <AppButton disabled={loading}>{loading ? "Creating..." : "Sign Up"}</AppButton>
          <p className="text-sm text-muted">Already have an account? <Link className="font-semibold text-royal" href="/login">Login</Link></p>
        </form>
      </main>
    </>
  );
}
