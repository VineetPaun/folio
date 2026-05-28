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
  Terminal,
} from "@phosphor-icons/react"

interface DeveloperProProps {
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

export default function DeveloperPro({
  profile,
  experience,
  skills,
  projects,
  achievements,
  theme,
}: DeveloperProProps): React.JSX.Element {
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
    "--primary": theme.accentColor || "#10b981", // Default emerald for developers
  } as React.CSSProperties

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 selection:bg-[var(--primary)]/30 selection:text-[var(--primary)]" style={accentStyle}>
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="space-y-20">
            {/* Hero */}
            <header className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-xs font-medium text-[var(--primary)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]"></span>
                </span>
                {profile.availability || "Available for work"}
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
                  {profile.displayName}
                </h1>
                <p className="text-2xl font-medium text-[var(--primary)] md:text-3xl">
                  {profile.profession}
                </p>
                {profile.headline && (
                  <p className="max-w-2xl text-lg text-zinc-400">
                    {profile.headline}
                  </p>
                )}
              </div>

              {profile.bio && (
                <div className="prose prose-invert max-w-2xl">
                  <p className="text-zinc-400 whitespace-pre-wrap leading-relaxed">
                    {profile.bio}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-4">
                {profile.contactEmail && (
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition-transform hover:scale-[1.02]"
                  >
                    <Envelope className="size-5" />
                    Email Me
                  </a>
                )}
                {profile.links && Object.entries(profile.links).map(([platform, url]) => {
                  if (!url) return null;
                  const Icon = socialIcons[platform] ?? Globe;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-12 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-400 transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    >
                      <Icon className="size-6" />
                    </a>
                  );
                })}
              </div>
            </header>

            {/* Experience */}
            {experience.length > 0 && (
              <section className="space-y-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded bg-zinc-900 border border-zinc-800">
                    <Briefcase className="size-4 text-[var(--primary)]" />
                  </div>
                  Experience
                </h2>
                <div className="space-y-12">
                  {experience.map((exp, i) => (
                    <div key={i} className="group relative grid gap-2 sm:grid-cols-[160px_1fr]">
                      <div className="text-sm font-medium text-zinc-500 pt-1">
                        {exp.startYear} — {exp.isCurrent ? "Present" : exp.endYear}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white group-hover:text-[var(--primary)] transition-colors">
                          {exp.jobTitle}
                        </h3>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <span className="font-medium">{exp.companyName}</span>
                          {exp.location && (
                            <>
                              <span className="text-zinc-700">•</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="size-3" />
                                {exp.location}
                              </span>
                            </>
                          )}
                        </div>
                        {exp.description && (
                          <p className="text-zinc-400 leading-relaxed max-w-2xl">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section className="space-y-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded bg-zinc-900 border border-zinc-800">
                    <Terminal className="size-4 text-[var(--primary)]" />
                  </div>
                  Projects
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {projects.map((proj, i) => (
                    <div
                      key={i}
                      className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-[var(--primary)]/50 hover:bg-zinc-900"
                    >
                      <h3 className="text-lg font-bold text-white group-hover:text-[var(--primary)]">
                        {proj.title}
                      </h3>
                      {proj.tagline && (
                        <p className="mt-2 text-sm text-zinc-400">
                          {proj.tagline}
                        </p>
                      )}
                      <div className="mt-auto pt-6">
                        {proj.toolsUsed && proj.toolsUsed.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {proj.toolsUsed.map((tool) => (
                              <span key={tool} className="rounded-md bg-zinc-800 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline"
                          >
                            Live Demo
                            <ArrowSquareOut className="size-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Skills */}
            {skills.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-300 hover:border-[var(--primary)]/50 hover:text-white transition-colors"
                    >
                      {skill.name}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Achievements */}
            {achievements.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Achievements
                </h2>
                <div className="space-y-4">
                  {achievements.map((ach, i) => (
                    <div key={i} className="space-y-1">
                      <h3 className="text-sm font-semibold text-white">{ach.title}</h3>
                      {ach.issuer && (
                        <p className="text-xs text-zinc-500">{ach.issuer}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <footer className="pt-12 text-center text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
              © {new Date().getFullYear()} • Built with Folio
            </footer>
          </aside>
        </div>
      </div>
    </div>
  )
}
