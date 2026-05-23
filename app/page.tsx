import { ArrowRight, Edit3, FileText, Layers, Mic2, Save, Sparkles, Wallet, Users } from "lucide-react";
import { AppButton } from "@/components/AppButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PricingCard } from "@/components/PricingCard";

const features = [
  ["AI Presentation Generator", Sparkles],
  ["Editable Slides", Edit3],
  ["Speaker Notes", Mic2],
  ["Smart Outlines", Layers],
  ["Export Ready", FileText],
  ["Saved Projects", Save],
  ["Credit-Based Usage", Wallet],
  ["Future Team Collaboration", Users]
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy text-white">
          <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-200">SlideWise AI</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight md:text-6xl">Create beautiful presentations with AI in minutes.</h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-300">Turn your ideas into structured, editable, and export-ready presentations.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <AppButton href="/signup">Start Creating <ArrowRight size={16} /></AppButton>
                <AppButton href="/pricing" variant="secondary">View Pricing</AppButton>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/8 p-4 shadow-soft">
              <div className="aspect-video rounded-md bg-white p-7 text-navy">
                <p className="text-sm font-semibold text-royal">Generated Deck</p>
                <h2 className="mt-5 text-3xl font-bold">Growth Strategy 2026</h2>
                <ul className="mt-8 grid gap-3 text-sm text-muted">
                  <li>• Market opportunity and audience insight</li>
                  <li>• Three-part execution roadmap</li>
                  <li>• Speaker notes and visual direction included</li>
                </ul>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Outline", "Slides", "Notes"].map((item) => (
                  <div key={item} className="rounded-md bg-white/10 p-3 text-sm text-slate-200">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-navy">Everything needed for a strong first deck.</h2>
            <p className="mt-3 text-muted">Built for students, teachers, pastors, business owners, teams, and professionals who need clear slides quickly.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map(([label, Icon]) => (
              <div key={label as string} className="rounded-lg border border-line bg-white p-5 shadow-soft">
                <Icon className="text-royal" size={22} />
                <h3 className="mt-4 font-bold text-navy">{label as string}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-20">
            <h2 className="text-3xl font-bold text-navy">How it works</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {["Enter your topic", "Choose presentation style", "Generate slides", "Edit and export"].map((step, index) => (
                <div key={step} className="border-l-4 border-royal bg-surface p-5">
                  <span className="text-sm font-bold text-royal">Step {index + 1}</span>
                  <p className="mt-3 font-semibold text-navy">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-navy">Pricing preview</h2>
              <p className="mt-2 text-muted">Start free, then upgrade when paid billing is connected.</p>
            </div>
            <AppButton href="/pricing" variant="secondary">See all plans</AppButton>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <PricingCard name="Free" price="₱0/month" credits="5 credits/month" features={["Basic generation", "Save up to 3 presentations", "PDF export only"]} />
            <PricingCard name="Pro" price="₱499/month" credits="180 credits/month" features={["PowerPoint export", "More generations", "Premium templates placeholder"]} featured />
            <PricingCard name="Team" price="₱1,999/month" credits="1,000 credits/month" features={["Multiple users placeholder", "Shared workspace", "Admin dashboard"]} />
          </div>
        </section>

        <section className="bg-navy px-4 py-20 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold">Turn your next idea into a ready-to-edit deck.</h2>
              <p className="mt-2 text-slate-300">Generate slides, notes, layout ideas, and export-ready content from one prompt.</p>
            </div>
            <AppButton href="/signup">Start Creating</AppButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
