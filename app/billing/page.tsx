import { AppButton } from "@/components/AppButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";

export default function BillingPage() {
  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold text-navy">Billing</h1>
        <div className="mt-6 rounded-lg border border-line bg-white p-6 shadow-soft">
          <p className="text-muted">Real payment processing is intentionally not implemented yet. This page is prepared for Stripe subscriptions and Philippine/local payment providers such as PayMongo, Xendit, and Dragonpay.</p>
          <p className="mt-4 text-sm text-muted">Webhook signature verification and admin-only billing event access must be enforced before production launch.</p>
          <AppButton href="/pricing" className="mt-6">View Plans</AppButton>
        </div>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
