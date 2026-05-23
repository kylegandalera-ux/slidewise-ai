import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";

const cards = ["View users", "View presentations", "View subscriptions", "View credit transactions", "Adjust user credits", "Disable abusive users", "Manage templates", "Manage pricing plans"];

export default function AdminPage() {
  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold text-navy">Admin Placeholder</h1>
        <p className="mt-2 text-muted">Admin-only permissions must be enforced server-side and in Firestore rules before these functions become active.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {cards.map((card) => (
            <div key={card} className="rounded-lg border border-line bg-white p-5 shadow-soft">
              <h2 className="font-bold text-navy">{card}</h2>
              <p className="mt-2 text-sm text-muted">Placeholder module</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </ProtectedPage>
  );
}
