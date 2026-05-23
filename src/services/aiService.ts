import { getOpenAIClient } from "@/lib/openai";
import type { GeneratePresentationInput, Presentation, Slide } from "@/types/presentation";

function fallbackPresentation(input: GeneratePresentationInput, userId: string): Omit<Presentation, "id"> {
  const slides: Slide[] = Array.from({ length: input.slideCount }, (_, index) => ({
    id: `slide-${index + 1}`,
    type: index === 0 ? "title" : index === input.slideCount - 1 ? "conclusion" : "content",
    title: index === 0 ? input.topic : `${input.topic}: Key Point ${index}`,
    subtitle: index === 0 ? `${input.style} presentation for ${input.audience}` : "",
    content: [
      "Explain the main idea with a clear takeaway.",
      "Support the message with an example or evidence.",
      "Connect this slide to the next part of the story."
    ],
    speakerNotes: "Use this slide to guide the audience through the main message with a practical example.",
    visualSuggestion: "Use a clean, relevant image or simple diagram that reinforces the slide message.",
    layout: index === 0 ? "title-slide" : index === input.slideCount - 1 ? "conclusion" : "bullet-points"
  }));

  return {
    userId,
    title: input.topic,
    description: `A ${input.tone.toLowerCase()} ${input.style.toLowerCase()} presentation for ${input.audience}.`,
    style: input.style,
    audience: input.audience,
    slideCount: input.slideCount,
    status: "draft",
    theme: input.style === "Creative" ? "Creative Purple" : "Modern Blue",
    slides
  };
}

export async function generatePresentationWithAI(
  input: GeneratePresentationInput,
  userId: string
): Promise<Omit<Presentation, "id">> {
  const client = getOpenAIClient();
  const systemPrompt = `You create concise, editable presentation decks. Return only valid JSON matching this shape: {"title":"","description":"","style":"","audience":"","slides":[{"id":"slide-1","type":"title","title":"","subtitle":"","content":[""],"speakerNotes":"","visualSuggestion":"","layout":"title-slide"}]}. Allowed layouts: title-slide, section-header, bullet-points, two-column, quote, image-focus, conclusion, call-to-action.`;
  const userPrompt = `Create a ${input.slideCount}-slide presentation.
Topic: ${input.topic}
Audience: ${input.audience}
Style: ${input.style}
Tone: ${input.tone}
Additional instructions: ${input.additionalInstructions || "None"}
Speaker notes must be included. AI image generation is disabled, so visualSuggestion should be descriptive only.`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) throw new Error("AI response was empty.");
    const parsed = JSON.parse(text) as Partial<Presentation>;

    const normalized = fallbackPresentation(input, userId);
    return {
      ...normalized,
      title: parsed.title || normalized.title,
      description: parsed.description || normalized.description,
      style: parsed.style || input.style,
      audience: parsed.audience || input.audience,
      slides: Array.isArray(parsed.slides) && parsed.slides.length ? (parsed.slides as Slide[]) : normalized.slides,
      slideCount: Array.isArray(parsed.slides) && parsed.slides.length ? parsed.slides.length : input.slideCount
    };
  } catch (error) {
    if (process.env.NODE_ENV === "production") throw error;
    return fallbackPresentation(input, userId);
  }
}
