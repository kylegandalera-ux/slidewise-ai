import type { CreditActionType } from "@/types/credits";

export function calculateCreditCost(slideCount: number, actionType: CreditActionType) {
  if (actionType === "generate_presentation") return slideCount;
  if (actionType === "export_pptx") return 2;
  if (actionType === "rewrite_slide") return 1;
  if (actionType === "speaker_notes") return 3;
  if (actionType === "ai_image") return 5;
  return 0;
}
