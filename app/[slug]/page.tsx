"use client"

import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { use, useEffect } from "react"
import MinimalPro from "@/components/portfolio/templates/MinimalPro"
import DeveloperPro from "@/components/portfolio/templates/DeveloperPro"
import { SpinnerGap } from "@phosphor-icons/react"

const TEMPLATES = {
  "minimal-pro": MinimalPro,
  "developer-pro": DeveloperPro,
} as const

type TemplateSlug = keyof typeof TEMPLATES

export default function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>
}): React.JSX.Element {
  const { slug } = use(params)

  const portfolio = useQuery(api.portfolios.getPortfolioBySlug, {
    slug,
  })

  const profile = useQuery(
    api.profiles.getProfileByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const experience = useQuery(
    api.sections.experience.getExperienceByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const skills = useQuery(
    api.sections.skills.getSkillsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const projects = useQuery(
    api.sections.projects.getProjectsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const achievements = useQuery(
    api.sections.achievements.getAchievementsByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const logPageView = useMutation(api.analytics.logPageView)

  // Log page view on mount
  useEffect(() => {
    if (portfolio?._id && portfolio.isPublished) {
      logPageView({
        portfolioId: portfolio._id,
        referrer: typeof document !== "undefined" ? document.referrer : undefined,
        deviceType: typeof window !== "undefined"
          ? window.innerWidth < 768
            ? "mobile"
            : window.innerWidth < 1024
              ? "tablet"
              : "desktop"
          : undefined,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [portfolio?._id])

  if (portfolio === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="text-muted-foreground">Portfolio not found</p>
      </div>
    )
  }

  if (!portfolio.isPublished) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Coming Soon</h1>
        <p className="text-muted-foreground">This portfolio is not yet published</p>
      </div>
    )
  }

  const TemplateComponent = TEMPLATES[portfolio.templateSlug as TemplateSlug] || MinimalPro

  return (
    <TemplateComponent
      profile={profile ?? undefined}
      experience={experience ?? []}
      skills={skills ?? []}
      projects={projects ?? []}
      achievements={achievements ?? []}
      theme={portfolio.theme}
    />
  )
}
