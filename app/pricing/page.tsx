import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PricingCard } from "@/components/PricingCard";

const plans = [
  { name: "Free Plan", price: "₱0/month", credits: "5 credits/month", features: ["Basic AI presentation generation", "Save up to 3 presentations", "PDF export only"] },
  { name: "Starter Plan", price: "₱199/month", credits: "50 credits/month", features: ["Save more presentations", "Speaker notes", "Basic templates", "PDF export"] },
  { name: "Pro Plan", price: "₱499/month", credits: "180 credits/month", features: ["More AI generations", "PowerPoint export", "Premium templates placeholder", "Priority generation placeholder"], featured: true },
  { name: "Premium Plan", price: "₱999/month", credits: "450 credits/month", features: ["Advanced AI tools placeholder", "Brand kit placeholder", "Team sharing placeholder", "Priority support placeholder"] },
  { name: "Team Plan", price: "₱1,999/month", credits: "1,000 credits/month", features: ["Multiple users placeholder", "Shared workspace placeholder", "Admin dashboard placeholder"] }
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-14">
        <h1 className="text-4xl font-bold text-navy">Pricing</h1>
        <p className="mt-3 max-w-2xl text-muted">Upgrade buttons are placeholders until Stripe, PayMongo, Xendit, or Dragonpay is connected.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {plans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}
