import { generateText } from "ai"
import { xai } from "@ai-sdk/openai"

export const runtime = "edge"

export async function POST(req: Request): Promise<Response> {
  const { prompt } = await req.json()

  try {
    const { text } = await generateText({
      model: xai("grok-3"),
      prompt,
    })

    return new Response(JSON.stringify({ text }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    })
  } catch (e: any) {
    console.error(e)
    return new Response(
      JSON.stringify({
        error: {
          message: e.message,
        },
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    )
  }
}
