export type SlideLayout =
  | "title-slide"
  | "section-header"
  | "bullet-points"
  | "two-column"
  | "quote"
  | "image-focus"
  | "conclusion"
  | "call-to-action";

export type PresentationStyle =
  | "Professional"
  | "Educational"
  | "Inspirational"
  | "Business Pitch"
  | "Sermon / Church Presentation"
  | "Training / Workshop"
  | "Minimalist"
  | "Creative"
  | "Storytelling";

export type PresentationTheme =
  | "Classic Professional"
  | "Modern Blue"
  | "Creative Purple"
  | "Minimal White"
  | "Church / Ministry"
  | "Business Pitch"
  | "Education";

export interface Slide {
  id: string;
  type?: string;
  title: string;
  subtitle?: string;
  content: string[];
  speakerNotes: string;
  visualSuggestion: string;
  layout: SlideLayout;
}

export interface Presentation {
  id?: string;
  userId: string;
  title: string;
  description: string;
  style: string;
  audience: string;
  slideCount: number;
  status: "draft" | "published" | "archived";
  theme?: PresentationTheme;
  slides: Slide[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface GeneratePresentationInput {
  topic: string;
  audience: string;
  style: string;
  slideCount: 5 | 10 | 15 | 20;
  tone: string;
  additionalInstructions?: string;
}
