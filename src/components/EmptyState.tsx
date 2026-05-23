import { AppButton } from "./AppButton";

export function EmptyState({ title, description, actionHref, actionLabel }: { title: string; description: string; actionHref?: string; actionLabel?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-white p-10 text-center">
      <h3 className="text-lg font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted">{description}</p>
      {actionHref && actionLabel && <AppButton href={actionHref} className="mt-5">{actionLabel}</AppButton>}
    </div>
  );
}
