import type { Slide } from "@/types/presentation";

export function SlideList({
  slides,
  selectedIndex,
  onSelect
}: {
  slides: Slide[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="grid gap-2">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          onClick={() => onSelect(index)}
          className={`rounded-md border p-3 text-left text-sm transition ${
            selectedIndex === index ? "border-royal bg-blue-50" : "border-line bg-white hover:border-royal"
          }`}
        >
          <span className="font-semibold text-navy">Slide {index + 1}</span>
          <span className="mt-1 block truncate text-muted">{slide.title}</span>
        </button>
      ))}
    </div>
  );
}
