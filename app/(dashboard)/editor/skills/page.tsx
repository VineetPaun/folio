"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { SpinnerGap, Plus, X, Code } from "@phosphor-icons/react"

const CATEGORIES = ["technical", "tools", "soft", "language"] as const
const PROFICIENCY_LEVELS = ["beginner", "intermediate", "advanced", "expert"] as const

const CATEGORY_COLORS: Record<string, string> = {
  technical: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  tools: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  soft: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  language: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
}

export default function SkillsEditorPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )
  const skills = useQuery(
    api.sections.skills.getSkillsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )
  const addSkill = useMutation(api.sections.skills.addSkill)
  const deleteSkill = useMutation(api.sections.skills.deleteSkill)

  const [newSkill, setNewSkill] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("technical")
  const [selectedProficiency, setSelectedProficiency] = useState<string>("intermediate")
  const [isAdding, setIsAdding] = useState(false)

  const handleAddSkill = async (): Promise<void> => {
    if (!portfolio?._id || !newSkill.trim()) return

    setIsAdding(true)
    try {
      await addSkill({
        portfolioId: portfolio._id,
        name: newSkill.trim(),
        category: selectedCategory,
        proficiency: selectedProficiency,
        displayOrder: skills?.length ?? 0,
      })
      setNewSkill("")
    } finally {
      setIsAdding(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAddSkill()
    }
  }

  const handleDeleteSkill = async (skillId: Parameters<typeof deleteSkill>[0]["skillId"]): Promise<void> => {
    await deleteSkill({ skillId })
  }

  if (!portfolio || skills === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  const groupedSkills = skills.reduce<Record<string, typeof skills>>(
    (acc, skill) => {
      const cat = skill.category ?? "technical"
      if (!acc[cat]) acc[cat] = []
      acc[cat].push(skill)
      return acc
    },
    {}
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Skills</h1>
        <p className="text-muted-foreground">Add your skills and proficiency levels</p>
      </div>

      {/* Add skill input */}
      <div className="space-y-4 rounded-xl border bg-card p-6">
        <div className="flex gap-2">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a skill and press Enter..."
            className="flex-1"
          />
          <Button onClick={handleAddSkill} disabled={isAdding || !newSkill.trim()} className="gap-1.5">
            {isAdding ? <SpinnerGap className="size-4 animate-spin" /> : <Plus className="size-4" />}
            Add
          </Button>
        </div>

        {/* Category & Proficiency selectors */}
        <div className="flex flex-wrap gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Category</p>
            <div className="flex gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                    selectedCategory === cat
                      ? CATEGORY_COLORS[cat]
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">Proficiency</p>
            <div className="flex gap-1.5">
              {PROFICIENCY_LEVELS.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedProficiency(level)}
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-all ${
                    selectedProficiency === level
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills display */}
      {skills.length === 0 ? (
        <div className="flex min-h-[20vh] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <Code className="mb-3 size-10 text-muted-foreground/50" />
          <p className="font-medium text-muted-foreground">No skills yet</p>
          <p className="text-sm text-muted-foreground/70">Type a skill above and press Enter</p>
        </div>
      ) : (
        <div className="space-y-6">
          {CATEGORIES.map((category) => {
            const categorySkills = groupedSkills[category]
            if (!categorySkills?.length) return null

            return (
              <div key={category} className="space-y-3">
                <h3 className="text-sm font-semibold capitalize text-muted-foreground">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <Badge
                      key={skill._id}
                      variant="secondary"
                      className={`gap-1 py-1.5 pl-3 pr-1.5 text-sm ${CATEGORY_COLORS[category] ?? ""}`}
                    >
                      {skill.name}
                      {skill.proficiency && (
                        <span className="ml-1 text-[10px] opacity-60">
                          ({skill.proficiency})
                        </span>
                      )}
                      <button
                        onClick={() => handleDeleteSkill(skill._id)}
                        className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                        aria-label={`Remove ${skill.name}`}
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
