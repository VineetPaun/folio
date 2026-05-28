import {
  Envelope,
  MapPin,
  Briefcase,
  GraduationCap,
  Trophy,
  ArrowSquareOut,
  LinkedinLogo,
  GithubLogo,
  XLogo,
  Globe,
} from "@phosphor-icons/react"

interface MinimalProProps {
  profile?: {
    displayName: string
    profession: string
    headline?: string
    bio?: string
    location?: string
    availability?: string
    avatarUrl?: string
    contactEmail?: string
    links?: Record<string, string>
  }
  experience: {
    jobTitle: string
    companyName: string
    startYear: number
    endYear?: number
    isCurrent: boolean
    description?: string
    location?: string
    isRemote: boolean
  }[]
  skills: {
    name: string
    category?: string
    proficiency?: string
  }[]
  projects: {
    title: string
    tagline?: string
    toolsUsed?: string[]
    liveUrl?: string
    isFeatured: boolean
  }[]
  achievements: {
    title: string
    issuer?: string
    description?: string
  }[]
  theme: {
    accentColor?: string
    darkMode?: boolean
  }
}

export default function MinimalPro({
  profile,
  experience,
  skills,
  projects,
  achievements,
  theme,
}: MinimalProProps): React.JSX.Element {
  if (!profile) {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Loading...</div>
  }

  const socialIcons: Record<string, typeof LinkedinLogo> = {
    linkedin: LinkedinLogo,
    github: GithubLogo,
    twitter: XLogo,
    website: Globe,
  }

  const accentStyle = {
    "--primary": theme.accentColor || "#6366f1",
  } as React.CSSProperties

  return (
    <div className="min-h-screen bg-background text-foreground" style={accentStyle}>
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        {/* Hero */}
        <header className="space-y-6 pb-12">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              {profile.displayName}
            </h1>
            <p className="text-xl font-medium text-[var(--primary)]">{profile.profession}</p>
            {profile.headline && (
              <p className="text-lg text-muted-foreground">{profile.headline}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {profile.location && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {profile.location}
              </span>
            )}
            {profile.availability && (
              <span className="rounded-full bg-[var(--primary)]/10 px-3 py-0.5 text-xs font-medium text-[var(--primary)]">
                {profile.availability}
              </span>
            )}
          </div>

          {/* Social links */}
          {profile.links && Object.keys(profile.links).length > 0 && (
            <div className="flex gap-3">
              {Object.entries(profile.links)
                .filter(([, url]) => url)
                .map(([platform, url]) => {
                  const Icon = socialIcons[platform] ?? Globe
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      aria-label={platform}
                    >
                      <Icon className="size-4" />
                    </a>
                  )
                })}
            </div>
          )}

          {profile.bio && (
            <div className="prose prose-neutral max-w-none dark:prose-invert">
              <p className="text-base leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {profile.bio}
              </p>
            </div>
          )}
        </header>

        {/* Experience */}
        {experience.length > 0 && (
          <section className="border-t py-12">
            <h2 className="mb-8 flex items-center gap-2 text-xl font-bold">
              <Briefcase className="size-5 text-[var(--primary)]" />
              Experience
            </h2>
            <div className="space-y-8">
              {experience.map((exp, i) => (
                <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:size-2 before:rounded-full before:bg-[var(--primary)]">
                  <h3 className="font-semibold">{exp.jobTitle}</h3>
                  <p className="text-sm text-muted-foreground">{exp.companyName}</p>
                  <p className="text-xs text-muted-foreground">
                    {exp.startYear} — {exp.isCurrent ? "Present" : exp.endYear}
                    {exp.location && ` · ${exp.location}`}
                    {exp.isRemote && " · Remote"}
                  </p>
                  {exp.description && (
                    <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="border-t py-12">
            <h2 className="mb-8 flex items-center gap-2 text-xl font-bold">
              <GraduationCap className="size-5 text-[var(--primary)]" />
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="rounded-full border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-[var(--primary)]/10 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="border-t py-12">
            <h2 className="mb-8 text-xl font-bold">Projects</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((proj, i) => (
                <div
                  key={i}
                  className={`rounded-xl border p-5 transition-all hover:shadow-lg ${
                    proj.isFeatured ? "border-[var(--primary)]/30 bg-[var(--primary)]/5" : "bg-card"
                  }`}
                >
                  <h3 className="font-semibold">{proj.title}</h3>
                  {proj.tagline && (
                    <p className="mt-1 text-sm text-muted-foreground">{proj.tagline}</p>
                  )}
                  {proj.toolsUsed && proj.toolsUsed.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {proj.toolsUsed.map((tool) => (
                        <span key={tool} className="rounded bg-muted px-2 py-0.5 text-xs">{tool}</span>
                      ))}
                    </div>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-[var(--primary)] hover:underline font-medium"
                    >
                      <ArrowSquareOut className="size-3.5" />
                      View Project
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section className="border-t py-12">
            <h2 className="mb-8 flex items-center gap-2 text-xl font-bold">
              <Trophy className="size-5 text-[var(--primary)]" />
              Achievements
            </h2>
            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Trophy className="mt-0.5 size-4 shrink-0 text-amber-500" weight="fill" />
                  <div>
                    <h3 className="font-medium">{ach.title}</h3>
                    {ach.issuer && (
                      <p className="text-sm text-muted-foreground">{ach.issuer}</p>
                    )}
                    {ach.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{ach.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {profile.contactEmail && (
          <section className="border-t py-12 text-center">
            <h2 className="mb-4 text-xl font-bold">Get in Touch</h2>
            <a
              href={`mailto:${profile.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-medium text-white transition-transform hover:scale-105"
            >
              <Envelope className="size-4" />
              {profile.contactEmail}
            </a>
          </section>
        )}

        {/* Footer */}
        <footer className="border-t pt-8 text-center text-xs text-muted-foreground">
          Built with Folio
        </footer>
      </div>
    </div>
  )
}
