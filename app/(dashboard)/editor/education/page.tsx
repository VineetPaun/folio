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
  GraduationCap,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"

export default function EducationEditorPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )
  const education = useQuery(
    api.sections.education.getEducationByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )
  const addEducation = useMutation(api.sections.education.addEducation)
  const updateEducation = useMutation(api.sections.education.updateEducation)
  const deleteEducation = useMutation(api.sections.education.deleteEducation)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<Id<"education"> | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [degree, setDegree] = useState("")
  const [institution, setInstitution] = useState("")
  const [startYear, setStartYear] = useState("")
  const [endYear, setEndYear] = useState("")
  const [isOngoing, setIsOngoing] = useState(false)
  const [grade, setGrade] = useState("")
  const [activities, setActivities] = useState("")

  const resetForm = (): void => {
    setDegree("")
    setInstitution("")
    setStartYear("")
    setEndYear("")
    setIsOngoing(false)
    setGrade("")
    setActivities("")
    setEditingId(null)
  }

  const openEditDialog = (edu: NonNullable<typeof education>[number]): void => {
    setEditingId(edu._id)
    setDegree(edu.degree)
    setInstitution(edu.institution)
    setStartYear(edu.startYear?.toString() ?? "")
    setEndYear(edu.endYear?.toString() ?? "")
    setIsOngoing(edu.isOngoing)
    setGrade(edu.grade ?? "")
    setActivities(edu.activities ?? "")
    setIsDialogOpen(true)
  }

  const handleSave = async (): Promise<void> => {
    if (!portfolio?._id || !degree || !institution) return
    setIsSaving(true)
    try {
      if (editingId) {
        await updateEducation({
          educationId: editingId,
          degree,
          institution,
          startYear: startYear ? parseInt(startYear, 10) : undefined,
          endYear: endYear ? parseInt(endYear, 10) : undefined,
          isOngoing,
          grade: grade || undefined,
          activities: activities || undefined,
        })
      } else {
        await addEducation({
          portfolioId: portfolio._id,
          degree,
          institution,
          startYear: startYear ? parseInt(startYear, 10) : undefined,
          endYear: endYear ? parseInt(endYear, 10) : undefined,
          isOngoing,
          grade: grade || undefined,
          activities: activities || undefined,
          displayOrder: education?.length ?? 0,
        })
      }
      setIsDialogOpen(false)
      resetForm()
    } finally {
      setIsSaving(false)
    }
  }

  if (!portfolio || education === undefined) {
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
          <h1 className="text-2xl font-bold tracking-tight">Education</h1>
          <p className="text-muted-foreground">Add your educational background</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm() }}>
          <DialogTrigger asChild>
            <Button className="gap-1.5"><Plus className="size-4" />Add Education</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Education" : "Add Education"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Degree / Certificate *</Label>
                <Input value={degree} onChange={(e) => setDegree(e.target.value)} placeholder="e.g. B.Tech Computer Science" />
              </div>
              <div className="space-y-2">
                <Label>Institution *</Label>
                <Input value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="e.g. IIT Delhi" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Year</Label>
                  <Input type="number" value={startYear} onChange={(e) => setStartYear(e.target.value)} placeholder="2018" />
                </div>
                <div className="space-y-2">
                  <Label>End Year</Label>
                  <Input type="number" value={endYear} onChange={(e) => setEndYear(e.target.value)} placeholder="2022" disabled={isOngoing} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={isOngoing} onCheckedChange={setIsOngoing} id="ongoing" />
                <Label htmlFor="ongoing">Currently studying</Label>
              </div>
              <div className="space-y-2">
                <Label>Grade / GPA</Label>
                <Input value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="e.g. 9.1/10" />
              </div>
              <div className="space-y-2">
                <Label>Activities</Label>
                <Textarea value={activities} onChange={(e) => setActivities(e.target.value)} placeholder="Clubs, organizations, etc." rows={3} />
              </div>
              <Button onClick={handleSave} disabled={isSaving || !degree || !institution} className="w-full">
                {isSaving ? <SpinnerGap className="mr-2 size-4 animate-spin" /> : null}
                {editingId ? "Save Changes" : "Add Education"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {education.length === 0 ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <GraduationCap className="mb-3 size-10 text-muted-foreground/50" />
          <p className="font-medium text-muted-foreground">No education yet</p>
          <p className="text-sm text-muted-foreground/70">Add your educational background</p>
        </div>
      ) : (
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu._id} className="group flex items-start gap-4 rounded-xl border bg-card p-5 transition-all hover:shadow-md">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="size-5" />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
                <p className="text-xs text-muted-foreground">
                  {edu.startYear ?? ""} — {edu.isOngoing ? "Present" : edu.endYear ?? ""}
                  {edu.grade && ` · ${edu.grade}`}
                </p>
              </div>
              <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="ghost" size="icon" className="size-8" onClick={() => openEditDialog(edu)}>
                  <Pencil className="size-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="size-8 text-destructive" onClick={() => deleteEducation({ educationId: edu._id })}>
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
