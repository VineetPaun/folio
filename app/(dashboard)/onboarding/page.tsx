"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useMutation, useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import OnboardingSteps from "@/components/shared/OnboardingSteps"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  SpinnerGap,
  ArrowRight,
  ArrowLeft,
  Sparkle,
  CheckCircle,
} from "@phosphor-icons/react"

const PROFESSION_GROUPS = [
  "Software Engineering",
  "Design",
  "Product Management",
  "Data Science",
  "Marketing",
  "Content & Writing",
  "Finance & Consulting",
  "Education",
  "Healthcare",
  "Other",
] as const

const STEP_LABELS = ["About You", "Profession", "Your URL"]

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40)
}

export default function OnboardingPage(): React.JSX.Element {
  const router = useRouter()
  const { data: session } = useSession()
  const createPortfolio = useMutation(api.portfolios.createPortfolio)
  const createProfile = useMutation(api.profiles.createProfile)

  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Step 1: Name
  const [displayName, setDisplayName] = useState("")

  // Step 2: Profession
  const [profession, setProfession] = useState("")
  const [professionGroup, setProfessionGroup] = useState("")

  // Step 3: URL Slug
  const [slug, setSlug] = useState("")
  const [slugTouched, setSlugTouched] = useState(false)

  const isSlugAvailable = useQuery(
    api.portfolios.checkSlugAvailability,
    slug.length >= 3 ? { slug } : "skip"
  )

  const handleNameChange = useCallback(
    (value: string) => {
      setDisplayName(value)
      if (!slugTouched) {
        setSlug(generateSlug(value))
      }
    },
    [slugTouched]
  )

  const handleSlugChange = useCallback((value: string) => {
    setSlugTouched(true)
    setSlug(
      value
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "")
        .slice(0, 40)
    )
  }, [])

  const canProceed = (): boolean => {
    switch (step) {
      case 1:
        return displayName.trim().length >= 2
      case 2:
        return profession.trim().length >= 2
      case 3:
        return slug.length >= 3 && isSlugAvailable === true
      default:
        return false
    }
  }

  const handleSubmit = async (): Promise<void> => {
    if (!session?.user?.id) return

    setIsSubmitting(true)
    setError(null)

    try {
      const portfolioId = await createPortfolio({
        userId: session.user.id,
        slug,
        templateSlug: "minimal-pro",
      })

      await createProfile({
        portfolioId: portfolioId as Parameters<typeof createProfile>[0]["portfolioId"],
        displayName,
        profession,
        professionGroup: professionGroup || undefined,
      })

      router.push("/dashboard")
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create portfolio"
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] animate-pulse rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-[400px] w-[400px] animate-pulse rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2">
            <Sparkle className="size-6 text-primary" weight="fill" />
            <h1 className="text-2xl font-bold tracking-tight">
              Let&apos;s build your portfolio
            </h1>
          </div>
          <p className="text-muted-foreground">
            Answer a few questions to get started
          </p>
        </div>

        {/* Step indicator */}
        <OnboardingSteps
          currentStep={step}
          totalSteps={3}
          labels={STEP_LABELS}
        />

        {/* Step content */}
        <Card className="border-border/50 bg-card/80 shadow-xl backdrop-blur-xl">
          {step === 1 && (
            <>
              <CardHeader>
                <CardTitle>What&apos;s your name?</CardTitle>
                <CardDescription>
                  This will be displayed on your portfolio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="display-name">Full name</Label>
                  <Input
                    id="display-name"
                    placeholder="e.g. Rahul Sharma"
                    value={displayName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    autoFocus
                  />
                </div>
              </CardContent>
            </>
          )}

          {step === 2 && (
            <>
              <CardHeader>
                <CardTitle>What do you do?</CardTitle>
                <CardDescription>
                  Tell us about your profession
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profession">Job title / Profession</Label>
                  <Input
                    id="profession"
                    placeholder="e.g. Full Stack Developer"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profession-group">
                    Field{" "}
                    <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Select
                    value={professionGroup}
                    onValueChange={setProfessionGroup}
                  >
                    <SelectTrigger id="profession-group">
                      <SelectValue placeholder="Select your field" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROFESSION_GROUPS.map((group) => (
                        <SelectItem key={group} value={group}>
                          {group}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </>
          )}

          {step === 3 && (
            <>
              <CardHeader>
                <CardTitle>Choose your URL</CardTitle>
                <CardDescription>
                  This will be your portfolio&apos;s web address
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="slug">URL Slug</Label>
                  <div className="flex items-center gap-0">
                    <div className="flex h-9 items-center rounded-l-md border border-r-0 bg-muted px-3 text-sm text-muted-foreground">
                      folio.app/
                    </div>
                    <Input
                      id="slug"
                      value={slug}
                      onChange={(e) => handleSlugChange(e.target.value)}
                      className="rounded-l-none"
                      autoFocus
                    />
                  </div>

                  {/* Availability indicator */}
                  {slug.length >= 3 && (
                    <div className="flex items-center gap-1.5 text-sm">
                      {isSlugAvailable === undefined ? (
                        <SpinnerGap className="size-3.5 animate-spin text-muted-foreground" />
                      ) : isSlugAvailable ? (
                        <>
                          <CheckCircle
                            className="size-3.5 text-green-600 dark:text-green-400"
                            weight="fill"
                          />
                          <span className="text-green-600 dark:text-green-400">
                            folio.app/{slug} is available!
                          </span>
                        </>
                      ) : (
                        <span className="text-destructive">
                          This URL is already taken
                        </span>
                      )}
                    </div>
                  )}

                  {slug.length > 0 && slug.length < 3 && (
                    <p className="text-xs text-muted-foreground">
                      URL slug must be at least 3 characters
                    </p>
                  )}
                </div>
              </CardContent>
            </>
          )}
        </Card>

        {/* Error */}
        {error && (
          <div className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 1}
            className="gap-1"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>

          {step < 3 ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="gap-1"
            >
              Next
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
              className="gap-1"
            >
              {isSubmitting ? (
                <SpinnerGap className="size-4 animate-spin" />
              ) : (
                <Sparkle className="size-4" weight="fill" />
              )}
              Create Portfolio
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
