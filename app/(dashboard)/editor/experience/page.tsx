"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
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
  Briefcase,
  MapPin,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"

export default function ExperienceEditorPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )
  const experience = useQuery(
    api.sections.experience.getExperienceByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const addExperience = useMutation(api.sections.experience.addExperience)
  const updateExperience = useMutation(api.sections.experience.updateExperience)
  const deleteExperience = useMutation(api.sections.experience.deleteExperience)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<Id<"experience"> | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // Form state
  const [jobTitle, setJobTitle] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [employmentType, setEmploymentType] = useState("")
  const [location, setLocation] = useState("")
  const [isRemote, setIsRemote] = useState(false)
  const [startYear, setStartYear] = useState("")
  const [endYear, setEndYear] = useState("")
  const [isCurrent, setIsCurrent] = useState(false)
  const [description, setDescription] = useState("")

  const resetForm = (): void => {
    setJobTitle("")
    setCompanyName("")
    setEmploymentType("")
    setLocation("")
    setIsRemote(false)
    setStartYear("")
    setEndYear("")
    setIsCurrent(false)
    setDescription("")
    setEditingId(null)
  }

  const openEditDialog = (exp: NonNullable<typeof experience>[number]): void => {
    setEditingId(exp._id)
    setJobTitle(exp.jobTitle)
    setCompanyName(exp.companyName)
    setEmploymentType(exp.employmentType ?? "")
    setLocation(exp.location ?? "")
    setIsRemote(exp.isRemote)
    setStartYear(exp.startYear.toString())
    setEndYear(exp.endYear?.toString() ?? "")
    setIsCurrent(exp.isCurrent)
    setDescription(exp.description ?? "")
    setIsDialogOpen(true)
  }

  const handleSave = async (): Promise<void> => {
    if (!portfolio?._id || !jobTitle || !companyName || !startYear) return

    setIsSaving(true)
    try {
      if (editingId) {
        await updateExperience({
          experienceId: editingId,
          jobTitle,
          companyName,
          employmentType: employmentType || undefined,
          location: location || undefined,
          isRemote,
          startYear: parseInt(startYear, 10),
          endYear: endYear ? parseInt(endYear, 10) : undefined,
          isCurrent,
          description: description || undefined,
        })
      } else {
        await addExperience({
          portfolioId: portfolio._id,
          jobTitle,
          companyName,
          employmentType: employmentType || undefined,
          location: location || undefined,
          isRemote,
          startYear: parseInt(startYear, 10),
          endYear: endYear ? parseInt(endYear, 10) : undefined,
          isCurrent,
          description: description || undefined,
          displayOrder: experience?.length ?? 0,
        })
      }
      setIsDialogOpen(false)
      resetForm()
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: Id<"experience">): Promise<void> => {
    await deleteExperience({ experienceId: id })
  }

  if (!portfolio || experience === undefined) {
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
          <h1 className="text-2xl font-bold tracking-tight">Experience</h1>
          <p className="text-muted-foreground">Add your work history</p>
        </div>
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open)
            if (!open) resetForm()
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-1.5">
              <Plus className="size-4" />
              Add Experience
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Edit Experience" : "Add Experience"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Job Title *</Label>
                <Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="e.g. Senior Developer" />
              </div>
              <div className="space-y-2">
                <Label>Company *</Label>
                <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g. Google" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Employment Type</Label>
                  <Input value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} placeholder="Full-time" />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="San Francisco" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={isRemote} onCheckedChange={setIsRemote} id="remote" />
                <Label htmlFor="remote">Remote</Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Year *</Label>
                  <Input type="number" value={startYear} onChange={(e) => setStartYear(e.target.value)} placeholder="2020" />
                </div>
                <div className="space-y-2">
                  <Label>End Year</Label>
                  <Input type="number" value={endYear} onChange={(e) => setEndYear(e.target.value)} placeholder="2024" disabled={isCurrent} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={isCurrent} onCheckedChange={setIsCurrent} id="current" />
                <Label htmlFor="current">I currently work here</Label>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What did you accomplish?" rows={4} />
              </div>
              <Button onClick={handleSave} disabled={isSaving || !jobTitle || !companyName || !startYear} className="w-full">
                {isSaving ? <SpinnerGap className="mr-2 size-4 animate-spin" /> : null}
                {editingId ? "Save Changes" : "Add Experience"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Experience list */}
      {experience.length === 0 ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <Briefcase className="mb-3 size-10 text-muted-foreground/50" />
          <p className="font-medium text-muted-foreground">No experience yet</p>
          <p className="text-sm text-muted-foreground/70">Click &quot;Add Experience&quot; to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {experience.map((exp) => (
            <div key={exp._id} className="group flex items-start gap-4 rounded-xl border bg-card p-5 transition-all hover:shadow-md">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Briefcase className="size-5" />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{exp.jobTitle}</h3>
                <p className="text-sm text-muted-foreground">{exp.companyName} · {exp.employmentType ?? "Full-time"}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{exp.startYear} — {exp.isCurrent ? "Present" : exp.endYear}</span>
                  {exp.location && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-0.5"><MapPin className="size-3" />{exp.location}</span>
                    </>
                  )}
                  {exp.isRemote && <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium">Remote</span>}
                </div>
                {exp.description && <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>}
              </div>
              <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="ghost" size="icon" className="size-8" onClick={() => openEditDialog(exp)}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8 text-destructive" onClick={() => handleDelete(exp._id)}>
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
