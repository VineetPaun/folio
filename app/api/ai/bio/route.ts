import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { generateBioStream } from "@/lib/openrouter"

export async function POST(request: NextRequest): Promise<Response> {
  try {
    const body = await request.json() as {
      displayName: string
      profession: string
      professionGroup?: string
      tone: "professional" | "casual" | "punchy"
    }

    const { displayName, profession, professionGroup, tone } = body

    if (!displayName || !profession || !tone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const validTones = ["professional", "casual", "punchy"]
    if (!validTones.includes(tone)) {
      return NextResponse.json(
        { error: "Invalid tone. Must be: professional, casual, or punchy" },
        { status: 400 }
      )
    }

    const stream = await generateBioStream({
      displayName,
      profession,
      professionGroup,
      tone,
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "Transfer-Encoding": "chunked",
      },
    })
  } catch {
    return NextResponse.json(
      { error: "Failed to generate bio" },
      { status: 500 }
    )
  }
}
