"use client"

import { useState, useCallback } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc } from "@/convex/_generated/dataModel"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import {
  SpinnerGap,
  FloppyDisk,
  CheckCircle,
  Layout,
  Palette,
} from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

const TEMPLATES = [
  {
    id: "minimal-pro",
    name: "Minimal Pro",
    description: "A clean, typography-focused layout for professionals.",
  },
  {
    id: "developer-pro",
    name: "Developer Pro",
    description: "Dark-themed, high-contrast layout inspired by code editors.",
  },
]

const ACCENT_COLORS = [
  { name: "Indigo", value: "#6366f1" },
  { name: "Emerald", value: "#10b981" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Zinc", value: "#3f3f46" },
]

export default function DesignEditorPage(): React.JSX.Element {
  const { data: session } = useSession()

  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )

  const updatePortfolio = useMutation(api.portfolios.updatePortfolio)

  if (!portfolio) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <DesignEditorForm
      portfolio={portfolio}
      updatePortfolio={updatePortfolio}
    />
  )
}

interface DesignEditorFormProps {
  portfolio: Doc<"portfolios">
  updatePortfolio: ReturnType<typeof useMutation<typeof api.portfolios.updatePortfolio>>
}

function DesignEditorForm({
  portfolio,
  updatePortfolio,
}: DesignEditorFormProps): React.JSX.Element {
  const [templateSlug, setTemplateSlug] = useState(portfolio.templateSlug)
  const [accentColor, setAccentColor] = useState(portfolio.theme.accentColor || "#6366f1")
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = useCallback(async (): Promise<void> => {
    setIsSaving(true)
    setSaved(false)

    try {
      await updatePortfolio({
        portfolioId: portfolio._id,
        templateSlug,
        theme: {
          ...portfolio.theme,
          accentColor,
        },
      })

      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setIsSaving(false)
    }
  }, [portfolio, templateSlug, accentColor, updatePortfolio])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Design</h1>
          <p className="text-muted-foreground">
            Customize the look and feel of your portfolio
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-1.5">
          {isSaving ? (
            <SpinnerGap className="size-4 animate-spin" />
          ) : saved ? (
            <CheckCircle className="size-4" weight="fill" />
          ) : (
            <FloppyDisk className="size-4" />
          )}
          {saved ? "Saved!" : "Save"}
        </Button>
      </div>

      {/* Template Selection */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Layout className="size-5 text-primary" />
          <h2 className="text-lg font-semibold">Template</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {TEMPLATES.map((template) => (
            <Card
              key={template.id}
              className={cn(
                "relative cursor-pointer overflow-hidden p-6 transition-all hover:border-primary/50",
                templateSlug === template.id
                  ? "border-2 border-primary ring-2 ring-primary/10"
                  : "border border-zinc-200 dark:border-zinc-800"
              )}
              onClick={() => setTemplateSlug(template.id)}
            >
              <div className="space-y-2">
                <h3 className="font-bold">{template.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {template.description}
                </p>
              </div>
              {templateSlug === template.id && (
                <div className="absolute right-4 top-4">
                  <CheckCircle className="size-5 text-primary" weight="fill" />
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Accent Color */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="size-5 text-primary" />
          <h2 className="text-lg font-semibold">Accent Color</h2>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <div className="space-y-4">
            <Label>Choose a color</Label>
            <div className="flex flex-wrap gap-3">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setAccentColor(color.value)}
                  className={cn(
                    "group relative size-10 rounded-full transition-transform hover:scale-110",
                    accentColor === color.value && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  )}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                >
                  {accentColor === color.value && (
                    <CheckCircle className="absolute inset-0 m-auto size-5 text-white" weight="bold" />
                  )}
                </button>
              ))}
              <div className="relative size-10 overflow-hidden rounded-full border-2 border-dashed border-muted-foreground/30 transition-transform hover:scale-110">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="absolute inset-[-5px] size-[150%] cursor-pointer bg-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Hint */}
      <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
        <p>
          Tip: You can preview your changes by visiting your portfolio at{" "}
          <span className="font-mono text-primary">folio.app/{portfolio.slug}</span> after saving.
        </p>
      </div>
    </div>
  )
}
