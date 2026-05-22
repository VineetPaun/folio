"use client"

import Link from "next/link"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import SectionCard from "@/components/editor/SectionCard"
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  FolderSimple,
  Trophy,
  Sparkle,
  Eye,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { SpinnerGap } from "@phosphor-icons/react"

export default function DashboardPage(): React.JSX.Element {
  const { data: session } = useSession()

  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )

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

  if (!portfolio || profile === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  // Calculate section completion
  const profileComplete = profile
    ? [
        profile.displayName,
        profile.profession,
        profile.headline,
        profile.bio,
      ].filter(Boolean).length / 4
    : 0

  const experienceComplete = (experience?.length ?? 0) > 0 ? 1 : 0
  const skillsComplete = (skills?.length ?? 0) > 0 ? 1 : 0
  const projectsComplete = (projects?.length ?? 0) > 0 ? 1 : 0
  const achievementsComplete = (achievements?.length ?? 0) > 0 ? 1 : 0

  const overallCompletion = Math.round(
    ((profileComplete +
      experienceComplete +
      skillsComplete +
      projectsComplete +
      achievementsComplete) /
      5) *
      100
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back
            {profile?.displayName ? `, ${profile.displayName}` : ""}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Your portfolio is{" "}
            <span className="font-semibold text-foreground">
              {overallCompletion}%
            </span>{" "}
            complete
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/${portfolio.slug}`}
            target="_blank"
          >
            <Button variant="outline" size="sm" className="gap-1.5">
              <Eye className="size-4" />
              Preview
            </Button>
          </Link>
          {!portfolio.isPublished && (
            <Button size="sm" className="gap-1.5">
              <Sparkle className="size-4" weight="fill" />
              Publish
            </Button>
          )}
        </div>
      </div>

      {/* Completion bar */}
      <div className="space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${overallCompletion}%` }}
          />
        </div>
      </div>

      {/* Section cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SectionCard
          title="Profile"
          description="Name, headline, bio & links"
          icon={User}
          href="/editor/profile"
          completion={Math.round(profileComplete * 100)}
        />
        <SectionCard
          title="Experience"
          description="Work history & roles"
          icon={Briefcase}
          href="/editor/experience"
          completion={experienceComplete * 100}
          count={experience?.length}
        />
        <SectionCard
          title="Education"
          description="Degrees & certifications"
          icon={GraduationCap}
          href="/editor/education"
          completion={0}
        />
        <SectionCard
          title="Skills"
          description="Technical & soft skills"
          icon={Code}
          href="/editor/skills"
          completion={skillsComplete * 100}
          count={skills?.length}
        />
        <SectionCard
          title="Projects"
          description="Showcase your work"
          icon={FolderSimple}
          href="/editor/projects"
          completion={projectsComplete * 100}
          count={projects?.length}
        />
        <SectionCard
          title="Achievements"
          description="Awards & certifications"
          icon={Trophy}
          href="/editor/achievements"
          completion={achievementsComplete * 100}
          count={achievements?.length}
        />
      </div>
    </div>
  )
}
