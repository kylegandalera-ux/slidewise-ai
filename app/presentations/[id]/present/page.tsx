"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppButton } from "@/components/AppButton";
import { LoadingState } from "@/components/LoadingState";
import { ProtectedPage } from "@/components/ProtectedPage";
import { SlidePreview } from "@/components/SlidePreview";
import { getPresentation } from "@/services/presentationService";
import type { Presentation } from "@/types/presentation";

export default function PresentationModePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [index, setIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);

  useEffect(() => {
    if (params.id) getPresentation(params.id).then(setPresentation);
  }, [params.id]);

  const slide = presentation?.slides[index];

  return (
    <ProtectedPage>
      <main className="min-h-screen bg-slate-950 p-4 text-white">
        {!presentation || !slide ? (
          <LoadingState />
        ) : (
          <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl content-center gap-4">
            <SlidePreview slide={slide} theme={presentation.theme} showNotes={showNotes} />
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-slate-300">Slide {index + 1} of {presentation.slides.length}</span>
              <div className="flex flex-wrap gap-2">
                <AppButton variant="secondary" onClick={() => setIndex(Math.max(0, index - 1))}>Previous</AppButton>
                <AppButton variant="secondary" onClick={() => setShowNotes(!showNotes)}>{showNotes ? "Hide Notes" : "Show Notes"}</AppButton>
                <AppButton variant="secondary" onClick={() => setIndex(Math.min(presentation.slides.length - 1, index + 1))}>Next</AppButton>
                <AppButton onClick={() => router.push(`/presentations/${presentation.id}`)}>Exit</AppButton>
              </div>
            </div>
          </div>
        )}
      </main>
    </ProtectedPage>
  );
}
