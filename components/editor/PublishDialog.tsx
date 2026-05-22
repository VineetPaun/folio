"use client"

import { useState } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  SpinnerGap,
  CheckCircle,
  WarningCircle,
  Rocket,
  Globe,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"

interface PublishDialogProps {
  portfolioId: Id<"portfolios">
  slug: string
  isPublished: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function PublishDialog({
  portfolioId,
  slug,
  isPublished,
  open,
  onOpenChange,
}: PublishDialogProps): React.JSX.Element {
  const [isPublishing, setIsPublishing] = useState(false)
  const [justPublished, setJustPublished] = useState(false)

  const validation = useQuery(api.portfolios.validatePortfolio, {
    portfolioId,
  })

  const publishPortfolio = useMutation(api.portfolios.publishPortfolio)
  const unpublishPortfolio = useMutation(api.portfolios.unpublishPortfolio)

  const handlePublish = async (): Promise<void> => {
    setIsPublishing(true)
    try {
      await publishPortfolio({ portfolioId })
      setJustPublished(true)
    } finally {
      setIsPublishing(false)
    }
  }

  const handleUnpublish = async (): Promise<void> => {
    setIsPublishing(true)
    try {
      await unpublishPortfolio({ portfolioId })
      onOpenChange(false)
    } finally {
      setIsPublishing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {justPublished ? (
              <>
                <CheckCircle className="size-5 text-green-500" weight="fill" />
                Published!
              </>
            ) : (
              <>
                <Rocket className="size-5" />
                {isPublished ? "Portfolio Settings" : "Publish Portfolio"}
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {justPublished
              ? "Your portfolio is now live!"
              : isPublished
                ? "Your portfolio is currently published."
                : "Review your portfolio before going live."}
          </DialogDescription>
        </DialogHeader>

        {justPublished ? (
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
              <Globe className="size-5 text-green-600 dark:text-green-400" />
              <div>
                <p className="text-sm font-medium">Your portfolio is live at:</p>
                <a
                  href={`/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  folio.app/{slug}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {/* Validation checklist */}
            {validation && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Checklist</p>
                {validation.issues.length === 0 ? (
                  <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-300">
                    <CheckCircle className="size-4" weight="fill" />
                    All checks passed — ready to publish!
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {validation.issues.map((issue, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-700 dark:bg-amber-900/20 dark:text-amber-300"
                      >
                        <WarningCircle className="size-4 shrink-0" />
                        {issue}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <DialogFooter className="flex-col gap-2 sm:flex-row">
          {justPublished ? (
            <Button onClick={() => onOpenChange(false)} className="w-full">
              Done
            </Button>
          ) : isPublished ? (
            <Button
              variant="destructive"
              onClick={handleUnpublish}
              disabled={isPublishing}
              className="w-full"
            >
              {isPublishing && <SpinnerGap className="mr-2 size-4 animate-spin" />}
              Unpublish
            </Button>
          ) : (
            <Button
              onClick={handlePublish}
              disabled={isPublishing}
              className="w-full gap-1.5"
            >
              {isPublishing ? (
                <SpinnerGap className="size-4 animate-spin" />
              ) : (
                <Rocket className="size-4" />
              )}
              Publish Now
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
