import Link from "next/link";
import type { Presentation } from "@/types/presentation";
import { AppButton } from "./AppButton";

function formatDate(value: unknown) {
  if (!value) return "Not available";
  const date = typeof value === "object" && value !== null && "toDate" in value ? (value as { toDate: () => Date }).toDate() : new Date(String(value));
  return Number.isNaN(date.getTime()) ? "Not available" : date.toLocaleDateString();
}

export function PresentationCard({
  presentation,
  onDelete
}: {
  presentation: Presentation;
  onDelete?: () => void;
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <Link href={`/presentations/${presentation.id}`} className="block">
        <h3 className="text-lg font-bold text-navy">{presentation.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{presentation.description}</p>
      </Link>
      <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-muted">
        <span>Style: {presentation.style}</span>
        <span>{presentation.slideCount} slides</span>
        <span>Created: {formatDate(presentation.createdAt)}</span>
        <span>Updated: {formatDate(presentation.updatedAt)}</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <AppButton href={`/presentations/${presentation.id}`}>Open</AppButton>
        <AppButton variant="secondary" type="button">Duplicate</AppButton>
        {onDelete && <AppButton variant="danger" type="button" onClick={onDelete}>Delete</AppButton>}
      </div>
    </div>
  );
}
