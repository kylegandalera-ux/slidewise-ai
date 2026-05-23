import type { Slide, SlideLayout } from "@/types/presentation";
import { AppButton } from "./AppButton";
import { SelectField } from "./SelectField";

const layouts: SlideLayout[] = [
  "title-slide",
  "section-header",
  "bullet-points",
  "two-column",
  "quote",
  "image-focus",
  "conclusion",
  "call-to-action"
];

export function SlideEditor({
  slide,
  onChange,
  onDelete,
  onAdd
}: {
  slide: Slide;
  onChange: (slide: Slide) => void;
  onDelete: () => void;
  onAdd: () => void;
}) {
  function update(field: keyof Slide, value: string | string[]) {
    onChange({ ...slide, [field]: value });
  }

  return (
    <div className="grid gap-4 rounded-lg border border-line bg-white p-5 shadow-soft">
      <input
        value={slide.title}
        onChange={(event) => update("title", event.target.value)}
        className="rounded-md border border-line px-3 py-2 text-sm font-semibold outline-none focus:border-royal"
        placeholder="Slide title"
      />
      <input
        value={slide.subtitle ?? ""}
        onChange={(event) => update("subtitle", event.target.value)}
        className="rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-royal"
        placeholder="Subtitle"
      />
      <label className="grid gap-2 text-sm font-semibold text-navy">
        Bullet points
        <textarea
          value={(slide.content ?? []).join("\n")}
          onChange={(event) => update("content", event.target.value.split("\n").filter(Boolean))}
          className="min-h-32 rounded-md border border-line px-3 py-2 text-sm font-normal outline-none focus:border-royal"
          placeholder="One bullet per line"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        Speaker notes
        <textarea
          value={slide.speakerNotes}
          onChange={(event) => update("speakerNotes", event.target.value)}
          className="min-h-28 rounded-md border border-line px-3 py-2 text-sm font-normal outline-none focus:border-royal"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        Visual suggestion
        <textarea
          value={slide.visualSuggestion}
          onChange={(event) => update("visualSuggestion", event.target.value)}
          className="min-h-20 rounded-md border border-line px-3 py-2 text-sm font-normal outline-none focus:border-royal"
        />
      </label>
      <SelectField label="Layout" options={layouts} value={slide.layout} onChange={(event) => update("layout", event.target.value)} />
      <div className="flex flex-wrap gap-2">
        <AppButton type="button" variant="secondary" onClick={onAdd}>Add Slide</AppButton>
        <AppButton type="button" variant="danger" onClick={onDelete}>Delete Slide</AppButton>
      </div>
      <p className="text-xs text-muted">Reorder slides placeholder: drag-and-drop sequencing can be added in the next editor milestone.</p>
    </div>
  );
}
