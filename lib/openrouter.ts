import { OpenRouter } from "@openrouter/sdk"
import type { ChatMessages } from "@openrouter/sdk/models"

const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
})

const DEFAULT_MODEL = "google/gemma-4-26b-a4b-it:free"

interface GenerateBioOptions {
  displayName: string
  profession: string
  professionGroup?: string
  tone: "professional" | "casual" | "punchy"
}

const TONE_INSTRUCTIONS: Record<string, string> = {
  professional:
    "Write in a formal, polished tone suitable for LinkedIn or a corporate portfolio. Use third person. Focus on accomplishments and expertise.",
  casual:
    "Write in a warm, conversational first-person tone. Be approachable and personable while still professional. Show personality.",
  punchy:
    "Write in a bold, confident first-person tone. Use short, impactful sentences. Be memorable and energetic. Stand out.",
}

export async function generateBioStream(
  options: GenerateBioOptions
): Promise<ReadableStream<Uint8Array>> {
  const { displayName, profession, professionGroup, tone } = options

  const systemPrompt = `You are an expert portfolio bio writer. Generate a compelling professional bio for a portfolio website. ${TONE_INSTRUCTIONS[tone]} Keep the bio between 2-4 paragraphs. Do not include any headers, markdown formatting, or labels. Just write the bio text directly.`

  const userPrompt = `Write a ${tone} bio for ${displayName}, who is a ${profession}${professionGroup ? ` in the ${professionGroup} field` : ""}. Make it compelling and unique.`

  const messages: ChatMessages[] = [
    { content: systemPrompt, role: "system" },
    { content: userPrompt, role: "user" },
  ]

  const stream = await openrouter.chat.send({
    chatRequest: {
      model: DEFAULT_MODEL,
      messages,
      stream: true as const,
      maxTokens: 1000,
    },
  })

  const encoder = new TextEncoder()

  return new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          const choices = event.choices
          if (choices && choices.length > 0) {
            const delta = choices[0]?.delta
            if (delta && "content" in delta && typeof delta.content === "string") {
              controller.enqueue(encoder.encode(delta.content))
            }
          }
        }
        controller.close()
      } catch (error) {
        controller.error(error)
      }
    },
  })
}

export { openrouter, DEFAULT_MODEL }
