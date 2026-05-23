"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { AppButton } from "@/components/AppButton";
import { ErrorState } from "@/components/ErrorState";
import { Footer } from "@/components/Footer";
import { LoadingState } from "@/components/LoadingState";
import { Navbar } from "@/components/Navbar";
import { ProtectedPage } from "@/components/ProtectedPage";
import { SelectField } from "@/components/SelectField";
import { SlideEditor } from "@/components/SlideEditor";
import { SlideList } from "@/components/SlideList";
import { SlidePreview } from "@/components/SlidePreview";
import { useAuth } from "@/contexts/AuthContext";
import { getPresentation, updatePresentation } from "@/services/presentationService";
import type { Presentation, PresentationTheme, Slide } from "@/types/presentation";

const themes: PresentationTheme[] = ["Classic Professional", "Modern Blue", "Creative Purple", "Minimal White", "Church / Ministry", "Business Pitch", "Education"];

export default function PresentationEditorPage() {
  const params = useParams<{ id: string }>();
  const { user } = useAuth();
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!params.id) return;
    getPresentation(params.id).then((item) => {
      if (item && user && item.userId !== user.uid) {
        setError("You do not have access to this presentation.");
        setPresentation(null);
      } else {
        setPresentation(item);
      }
      setLoading(false);
    });
  }, [params.id, user]);

  const selectedSlide = useMemo(() => presentation?.slides[selectedIndex], [presentation, selectedIndex]);

  function updateSlide(slide: Slide) {
    if (!presentation) return;
    const slides = presentation.slides.map((item, index) => (index === selectedIndex ? slide : item));
    setPresentation({ ...presentation, slides, slideCount: slides.length });
  }

  function addSlide() {
    if (!presentation) return;
    const slide: Slide = {
      id: `slide-${Date.now()}`,
      type: "content",
      title: "New Slide",
      subtitle: "",
      content: ["Add your point here"],
      speakerNotes: "",
      visualSuggestion: "",
      layout: "bullet-points"
    };
    setPresentation({ ...presentation, slides: [...presentation.slides, slide], slideCount: presentation.slides.length + 1 });
    setSelectedIndex(presentation.slides.length);
  }

  function deleteSlide() {
    if (!presentation || presentation.slides.length <= 1) return;
    const slides = presentation.slides.filter((_, index) => index !== selectedIndex);
    setPresentation({ ...presentation, slides, slideCount: slides.length });
    setSelectedIndex(Math.max(0, selectedIndex - 1));
  }

  async function save() {
    if (!presentation?.id) return;
    setSaving(true);
    await updatePresentation(presentation.id, {
      title: presentation.title,
      description: presentation.description,
      theme: presentation.theme,
      slides: presentation.slides,
      slideCount: presentation.slides.length
    });
    setSaving(false);
  }

  async function exportPptx() {
    if (!presentation?.id || !user) return;
    const token = await user.getIdToken();
    const response = await fetch("/api/export-pptx", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ presentationId: presentation.id })
    });
    const data = await response.json();
    alert(response.ok ? data.message : data.error);
  }

  return (
    <ProtectedPage>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}
        {presentation && selectedSlide && (
          <>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <input value={presentation.title} onChange={(event) => setPresentation({ ...presentation, title: event.target.value })} className="w-full bg-transparent text-3xl font-bold text-navy outline-none" />
                <input value={presentation.description} onChange={(event) => setPresentation({ ...presentation, description: event.target.value })} className="mt-2 w-full bg-transparent text-sm text-muted outline-none" />
              </div>
              <div className="flex flex-wrap gap-2">
                <AppButton onClick={save} disabled={saving}>{saving ? "Saving..." : "Save Changes"}</AppButton>
                <AppButton href={`/presentations/${presentation.id}/present`} variant="secondary">Present</AppButton>
                <AppButton onClick={() => window.print()} variant="secondary">Export to PDF</AppButton>
                <AppButton onClick={exportPptx} variant="secondary">Export to PowerPoint</AppButton>
              </div>
            </div>
            <div className="mt-6 max-w-xs">
              <SelectField label="Preview Theme" options={themes} value={presentation.theme || "Modern Blue"} onChange={(event) => setPresentation({ ...presentation, theme: event.target.value as PresentationTheme })} />
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr_420px]">
              <SlideList slides={presentation.slides} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
              <SlideEditor slide={selectedSlide} onChange={updateSlide} onDelete={deleteSlide} onAdd={addSlide} />
              <SlidePreview slide={selectedSlide} theme={presentation.theme} />
            </div>
          </>
        )}
      </main>
      <Footer />
    </ProtectedPage>
  );
}
