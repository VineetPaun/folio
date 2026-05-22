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
  FolderSimple,
  Star,
  ArrowSquareOut,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"

export default function ProjectsEditorPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )
  const projects = useQuery(
    api.sections.projects.getProjectsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )
  const addProject = useMutation(api.sections.projects.addProject)
  const updateProject = useMutation(api.sections.projects.updateProject)
  const deleteProject = useMutation(api.sections.projects.deleteProject)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<Id<"projects"> | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [title, setTitle] = useState("")
  const [tagline, setTagline] = useState("")
  const [problem, setProblem] = useState("")
  const [yourRole, setYourRole] = useState("")
  const [outcome, setOutcome] = useState("")
  const [toolsUsed, setToolsUsed] = useState("")
  const [liveUrl, setLiveUrl] = useState("")
  const [isFeatured, setIsFeatured] = useState(false)

  const resetForm = (): void => {
    setTitle("")
    setTagline("")
    setProblem("")
    setYourRole("")
    setOutcome("")
    setToolsUsed("")
    setLiveUrl("")
    setIsFeatured(false)
    setEditingId(null)
  }

  const openEditDialog = (proj: NonNullable<typeof projects>[number]): void => {
    setEditingId(proj._id)
    setTitle(proj.title)
    setTagline(proj.tagline ?? "")
    setProblem(proj.problem ?? "")
    setYourRole(proj.yourRole ?? "")
    setOutcome(proj.outcome ?? "")
    setToolsUsed(proj.toolsUsed?.join(", ") ?? "")
    setLiveUrl(proj.liveUrl ?? "")
    setIsFeatured(proj.isFeatured)
    setIsDialogOpen(true)
  }

  const handleSave = async (): Promise<void> => {
    if (!portfolio?._id || !title) return

    setIsSaving(true)
    const tools = toolsUsed
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)

    try {
      if (editingId) {
        await updateProject({
          projectId: editingId,
          title,
          tagline: tagline || undefined,
          problem: problem || undefined,
          yourRole: yourRole || undefined,
          outcome: outcome || undefined,
          toolsUsed: tools.length > 0 ? tools : undefined,
          liveUrl: liveUrl || undefined,
          isFeatured,
        })
      } else {
        await addProject({
          portfolioId: portfolio._id,
          title,
          tagline: tagline || undefined,
          problem: problem || undefined,
          yourRole: yourRole || undefined,
          outcome: outcome || undefined,
          toolsUsed: tools.length > 0 ? tools : undefined,
          liveUrl: liveUrl || undefined,
          isFeatured,
          displayOrder: projects?.length ?? 0,
        })
      }
      setIsDialogOpen(false)
      resetForm()
    } finally {
      setIsSaving(false)
    }
  }

  if (!portfolio || projects === undefined) {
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
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Showcase your best work</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm() }}>
          <DialogTrigger asChild>
            <Button className="gap-1.5"><Plus className="size-4" />Add Project</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Project" : "Add Project"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. E-commerce Platform" />
              </div>
              <div className="space-y-2">
                <Label>Tagline</Label>
                <Input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="A short description" />
              </div>
              <div className="space-y-2">
                <Label>Problem</Label>
                <Textarea value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="What problem did it solve?" rows={2} />
              </div>
              <div className="space-y-2">
                <Label>Your Role</Label>
                <Input value={yourRole} onChange={(e) => setYourRole(e.target.value)} placeholder="e.g. Lead Developer" />
              </div>
              <div className="space-y-2">
                <Label>Outcome</Label>
                <Textarea value={outcome} onChange={(e) => setOutcome(e.target.value)} placeholder="Results and impact" rows={2} />
              </div>
              <div className="space-y-2">
                <Label>Tools Used</Label>
                <Input value={toolsUsed} onChange={(e) => setToolsUsed(e.target.value)} placeholder="React, Node.js, PostgreSQL (comma separated)" />
              </div>
              <div className="space-y-2">
                <Label>Live URL</Label>
                <Input type="url" value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={isFeatured} onCheckedChange={setIsFeatured} id="featured" />
                <Label htmlFor="featured">Featured project</Label>
              </div>
              <Button onClick={handleSave} disabled={isSaving || !title} className="w-full">
                {isSaving ? <SpinnerGap className="mr-2 size-4 animate-spin" /> : null}
                {editingId ? "Save Changes" : "Add Project"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {projects.length === 0 ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center">
          <FolderSimple className="mb-3 size-10 text-muted-foreground/50" />
          <p className="font-medium text-muted-foreground">No projects yet</p>
          <p className="text-sm text-muted-foreground/70">Add your first project to showcase</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((proj) => (
            <div key={proj._id} className="group relative overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg">
              {proj.isFeatured && (
                <div className="absolute right-3 top-3 z-10">
                  <Star className="size-5 text-amber-500" weight="fill" />
                </div>
              )}
              <div className="p-5 space-y-3">
                <h3 className="font-semibold text-lg">{proj.title}</h3>
                {proj.tagline && <p className="text-sm text-muted-foreground">{proj.tagline}</p>}
                {proj.toolsUsed && proj.toolsUsed.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {proj.toolsUsed.map((tool) => (
                      <span key={tool} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary hover:underline">
                      <ArrowSquareOut className="size-3" />Live
                    </a>
                  )}
                  <div className="flex-1" />
                  <Button variant="ghost" size="icon" className="size-7 opacity-0 group-hover:opacity-100" onClick={() => openEditDialog(proj)}>
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-7 text-destructive opacity-0 group-hover:opacity-100" onClick={() => deleteProject({ projectId: proj._id })}>
                    <Trash className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
