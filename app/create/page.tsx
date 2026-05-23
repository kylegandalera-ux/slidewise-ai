"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AppButton } from "@/components/AppButton";
import { ErrorState } from "@/components/ErrorState";
import { FormField } from "@/components/FormField";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";
import { SelectField } from "@/components/SelectField";
import { useAuth } from "@/contexts/AuthContext";

const audiences = ["General Audience", "Students", "Teachers", "Business Professionals", "Church Members", "Youth", "Corporate Team", "Custom"];
const styles = ["Professional", "Educational", "Inspirational", "Business Pitch", "Sermon / Church Presentation", "Training / Workshop", "Minimalist", "Creative", "Storytelling"];
const tones = ["Formal", "Friendly", "Motivational", "Simple", "Persuasive", "Academic"];

export default function CreatePresentationPage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const token = await user.getIdToken();

    try {
      const response = await fetch("/api/generate-presentation", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          topic: form.get("topic"),
          audience: form.get("audience"),
          style: form.get("style"),
          slideCount: Number(form.get("slideCount")),
          tone: form.get("tone"),
          additionalInstructions: form.get("additionalInstructions")
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Generation failed.");
      router.push(`/presentations/${data.presentation.id}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Generation failed.";
      setError(message.includes("Insufficient") ? "You do not have enough credits. Upgrade or buy credits to continue." : message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <div>
          <h1 className="text-3xl font-bold text-navy">Create Presentation</h1>
          <p className="mt-2 text-muted">Credits are checked and deducted on the server. Current balance: {profile?.creditsBalance ?? 0}</p>
        </div>
        <form onSubmit={onSubmit} className="mt-8 grid gap-5 rounded-lg border border-line bg-white p-6 shadow-soft">
          {error && <ErrorState message={error} />}
          <FormField label="Presentation Topic" name="topic" required placeholder="Example: A beginner-friendly guide to digital marketing" />
          <div className="grid gap-5 md:grid-cols-2">
            <SelectField label="Audience" name="audience" options={audiences} />
            <SelectField label="Presentation Style" name="style" options={styles} />
            <SelectField label="Number of Slides" name="slideCount" options={[5, 10, 15, 20]} />
            <SelectField label="Tone" name="tone" options={tones} />
          </div>
          <label className="grid gap-2 text-sm font-semibold text-navy">
            Additional Instructions
            <textarea name="additionalInstructions" className="min-h-32 rounded-md border border-line px-3 py-2 text-sm font-normal outline-none focus:border-royal" placeholder="Add must-cover points, audience context, scripture references, business goals, or preferred structure." />
          </label>
          <div className="rounded-md bg-surface p-4 text-sm text-muted">
            Credit cost: 5 slides = 5 credits, 10 = 10 credits, 15 = 15 credits, 20 = 20 credits. Speaker notes are included. AI image generation is disabled for MVP.
          </div>
          <AppButton disabled={loading}>{loading ? "Generating..." : "Generate Presentation"}</AppButton>
        </form>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
