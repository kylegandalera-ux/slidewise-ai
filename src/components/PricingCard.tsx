import { AppButton } from "./AppButton";

export function PricingCard({
  name,
  price,
  credits,
  features,
  featured
}: {
  name: string;
  price: string;
  credits: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div className={`rounded-lg border bg-white p-6 shadow-soft ${featured ? "border-royal" : "border-line"}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-navy">{name}</h3>
          <p className="mt-1 text-sm text-muted">{credits}</p>
        </div>
        {featured && <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-bold text-royal">Popular</span>}
      </div>
      <p className="mt-5 text-3xl font-bold text-navy">{price}</p>
      <ul className="mt-5 grid gap-3 text-sm text-muted">
        {features.map((feature) => (
          <li key={feature}>• {feature}</li>
        ))}
      </ul>
      <AppButton className="mt-6 w-full" variant={featured ? "primary" : "secondary"}>Upgrade</AppButton>
    </div>
  );
}
