export function CreditBadge({ credits }: { credits: number }) {
  return (
    <span className="inline-flex items-center rounded-md bg-green-50 px-3 py-1 text-sm font-semibold text-success">
      {credits} credits
    </span>
  );
}
