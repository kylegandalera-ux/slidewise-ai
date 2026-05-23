import { z } from "zod";
import { sanitizeText } from "./sanitize";

export const generatePresentationSchema = z.object({
  topic: z.string().min(3).max(500).transform((value) => sanitizeText(value, 500)),
  audience: z.string().min(2).max(120).transform((value) => sanitizeText(value, 120)),
  style: z.string().min(2).max(120).transform((value) => sanitizeText(value, 120)),
  slideCount: z.union([z.literal(5), z.literal(10), z.literal(15), z.literal(20)]),
  tone: z.string().min(2).max(80).transform((value) => sanitizeText(value, 80)),
  additionalInstructions: z
    .string()
    .max(1000)
    .optional()
    .transform((value) => sanitizeText(value ?? "", 1000))
});

export const exportPptxSchema = z.object({
  presentationId: z.string().min(1).max(120)
});
