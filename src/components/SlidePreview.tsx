import type { Slide } from "@/types/presentation";

const themeClasses: Record<string, string> = {
  "Classic Professional": "bg-navy text-white",
  "Modern Blue": "bg-blue-700 text-white",
  "Creative Purple": "bg-purple text-white",
  "Minimal White": "bg-white text-navy border border-line",
  "Church / Ministry": "bg-slate-800 text-white",
  "Business Pitch": "bg-slate-950 text-white",
  Education: "bg-emerald-700 text-white"
};

export function SlidePreview({ slide, theme = "Modern Blue", showNotes = true }: { slide: Slide; theme?: string; showNotes?: boolean }) {
  return (
    <div className="grid gap-4">
      <div className={`aspect-video rounded-lg p-8 shadow-soft ${themeClasses[theme] ?? themeClasses["Modern Blue"]}`}>
        <div className="flex h-full flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-75">{slide.layout}</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight">{slide.title}</h2>
            {slide.subtitle && <p className="mt-3 text-lg opacity-85">{slide.subtitle}</p>}
          </div>
          <ul className="grid gap-2 text-base opacity-95">
            {slide.content?.slice(0, 5).map((point, index) => (
              <li key={`${point}-${index}`}>• {point}</li>
            ))}
          </ul>
        </div>
      </div>
      {showNotes && (
        <div className="rounded-lg border border-line bg-white p-4 text-sm text-muted">
          <p className="font-semibold text-navy">Speaker notes</p>
          <p className="mt-2">{slide.speakerNotes || "No notes yet."}</p>
        </div>
      )}
    </div>
  );
}
