"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Plus,
  Pencil,
  Trash,
  SpinnerGap,
  Trophy,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"

export default function AchievementsEditorPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )
  const achievements = useQuery(
    api.sections.achievements.getAchievementsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )
  const addAchievement = useMutation(api.sections.achievements.addAchievement)
  const updateAchievement = useMutation(api.sections.achievements.updateAchievement)
  const deleteAchievement = useMutation(api.sections.achievements.deleteAchievement)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<Id<"achievements"> | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [title, setTitle] = useState("")
  const [issuer, setIssuer] = useState("")
  const [description, setDescription] = useState("")

  const resetForm = (): void => {
    setTitle("")
    setIssuer("")
    setDescription("")
    setEditingId(null)
  }

  const openEditDialog = (ach: NonNullable<typeof achievements>[number]): void => {
    setEditingId(ach._id)
    setTitle(ach.title)
    setIssuer(ach.issuer ?? "")
    setDescription(ach.description ?? "")
    setIsDialogOpen(true)
  }

  const handleSave = async (): Promise<void> => {
    if (!portfolio?._id || !title) return
    setIsSaving(true)
    try {
      if (editingId) {
        await updateAchievement({
          achievementId: editingId,
          title,
          issuer: issuer || undefined,
          description: description || undefined,
        })
      } else {
        await addAchievement({
          portfolioId: portfolio._id,
          title,
          issuer: issuer || undefined,
          description: description || undefined,
          displayOrder: achievements?.length ?? 0,
        })
      }
      setIsDialogOpen(false)
      resetForm()
    } finally {
      setIsSaving(false)
    }
  }

  if (!portfolio || achievements === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Achievements</h1>
          <p className="text-muted-foreground">Awards, certifications & honors</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm() }}>
          <DialogTrigger asChild>
            <Button className="gap-1.5"><Plus className="size-4" />Add Achievement</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Achievement" : "Add Achievement"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. AWS Solutions Architect" />
              </div>
              <div className="space-y-2">
                <Label>Issuer</Label>
                <Input value={issuer} onChange={(e) => setIssuer(e.target.value)} placeholder="e.g. Amazon Web Services" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Details about this achievement" rows={3} />
              </div>
              <Button onClick={handleSave} disabled={isSaving || !title} className="w-full">
                {isSaving ? <SpinnerGap className="mr-2 size-4 animate-spin" /> : null}
                {editingId ? "Save Changes" : "Add Achievement"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {achievements.length === 0 ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <Trophy className="mb-3 size-10 text-muted-foreground/50" />
          <p className="font-medium text-muted-foreground">No achievements yet</p>
          <p className="text-sm text-muted-foreground/70">Add your awards and certifications</p>
        </div>
      ) : (
        <div className="space-y-3">
          {achievements.map((ach) => (
            <div key={ach._id} className="group flex items-start gap-4 rounded-xl border bg-card p-5 transition-all hover:shadow-md">
              <Trophy className="mt-0.5 size-5 shrink-0 text-amber-500" weight="fill" />
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{ach.title}</h3>
                {ach.issuer && <p className="text-sm text-muted-foreground">{ach.issuer}</p>}
                {ach.description && <p className="text-sm text-muted-foreground">{ach.description}</p>}
              </div>
              <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="ghost" size="icon" className="size-8" onClick={() => openEditDialog(ach)}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8 text-destructive" onClick={() => deleteAchievement({ achievementId: ach._id })}>
                  <Trash className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
