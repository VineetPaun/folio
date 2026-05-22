"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { SpinnerGap, Sparkle, ArrowsClockwise } from "@phosphor-icons/react"

interface AiBioWriterProps {
  displayName: string
  profession: string
  professionGroup?: string
  onBioGenerated: (bio: string) => void
}

type Tone = "professional" | "casual" | "punchy"

const TONES: { value: Tone; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "👔" },
  { value: "casual", label: "Casual", emoji: "😊" },
  { value: "punchy", label: "Punchy", emoji: "⚡" },
]

export default function AiBioWriter({
  displayName,
  profession,
  professionGroup,
  onBioGenerated,
}: AiBioWriterProps): React.JSX.Element {
  const [selectedTone, setSelectedTone] = useState<Tone>("professional")
  const [generatedBio, setGeneratedBio] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerate = useCallback(async (): Promise<void> => {
    if (!displayName || !profession) return

    setIsGenerating(true)
    setGeneratedBio("")
    setHasGenerated(true)

    try {
      const response = await fetch("/api/ai/bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          profession,
          professionGroup,
          tone: selectedTone,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate")
      if (!response.body) throw new Error("No stream body")

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let text = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        setGeneratedBio(text)
      }
    } catch {
      setGeneratedBio("Failed to generate bio. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }, [displayName, profession, professionGroup, selectedTone])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkle className="size-4 text-primary" weight="fill" />
        <h3 className="text-sm font-semibold">AI Bio Writer</h3>
      </div>

      {/* Tone selector */}
      <div className="flex flex-wrap gap-2">
        {TONES.map((tone) => (
          <button
            key={tone.value}
            onClick={() => setSelectedTone(tone.value)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
              selectedTone === tone.value
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            {tone.emoji} {tone.label}
          </button>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleGenerate}
        disabled={isGenerating || !displayName || !profession}
        className="gap-1.5"
      >
        {isGenerating ? (
          <SpinnerGap className="size-3.5 animate-spin" />
        ) : hasGenerated ? (
          <ArrowsClockwise className="size-3.5" />
        ) : (
          <Sparkle className="size-3.5" weight="fill" />
        )}
        {isGenerating
          ? "Generating..."
          : hasGenerated
            ? "Try again"
            : "Generate bio"}
      </Button>

      {/* Generated bio preview */}
      {hasGenerated && generatedBio && (
        <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">
            {generatedBio}
            {isGenerating && (
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary" />
            )}
          </p>

          {!isGenerating && (
            <Button
              size="sm"
              onClick={() => onBioGenerated(generatedBio)}
              className="gap-1.5"
            >
              Use this bio
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
