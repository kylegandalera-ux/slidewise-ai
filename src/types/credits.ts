export type CreditActionType =
  | "generate_presentation"
  | "export_pptx"
  | "rewrite_slide"
  | "speaker_notes"
  | "ai_image"
  | "purchase"
  | "monthly_reset"
  | "admin_adjustment";

export interface CreditTransaction {
  id?: string;
  userId: string;
  presentationId?: string;
  actionType: CreditActionType;
  creditsUsed: number;
  creditsAdded: number;
  description: string;
  createdAt?: unknown;
}
