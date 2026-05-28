"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  Trophy,
  FolderSimple,
  ChartLine,
  Globe,
  SignOut,
  List,
  X,
  Palette,
} from "@phosphor-icons/react"
import type { Id } from "@/convex/_generated/dataModel"
import { useState } from "react"

interface DashboardSidebarProps {
  portfolioId: Id<"portfolios">
  slug: string
  isPublished: boolean
}

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: List },
  { href: "/editor/design", label: "Design", icon: Palette },
  { href: "/editor/profile", label: "Profile", icon: User },
  { href: "/editor/experience", label: "Experience", icon: Briefcase },
  { href: "/editor/education", label: "Education", icon: GraduationCap },
  { href: "/editor/skills", label: "Skills", icon: Code },
  { href: "/editor/projects", label: "Projects", icon: FolderSimple },
  { href: "/editor/achievements", label: "Achievements", icon: Trophy },
  { href: "/analytics", label: "Analytics", icon: ChartLine },
]

export default function DashboardSidebar({
  slug,
  isPublished,
}: DashboardSidebarProps): React.JSX.Element {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const handleSignOut = async (): Promise<void> => {
    await signOut()
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 px-4 py-5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <span className="text-sm font-bold">F</span>
        </div>
        <span className="text-lg font-bold tracking-tight">Folio</span>
      </div>

      <Separator />

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <Icon className="size-4" weight={isActive ? "fill" : "regular"} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <Separator />

      {/* Portfolio link & Publish status */}
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
          <Globe className="size-4 text-muted-foreground" />
          <span className="truncate text-xs text-muted-foreground">
            folio.app/{slug}
          </span>
          <div
            className={`ml-auto size-2 rounded-full ${
              isPublished ? "bg-green-500" : "bg-amber-500"
            }`}
            title={isPublished ? "Published" : "Draft"}
          />
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-muted-foreground"
          onClick={handleSignOut}
        >
          <SignOut className="size-4" />
          Sign out
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed left-4 top-4 z-50 flex size-10 items-center justify-center rounded-lg border bg-background shadow-sm md:hidden"
        aria-label="Toggle sidebar"
      >
        {isMobileOpen ? (
          <X className="size-5" />
        ) : (
          <List className="size-5" />
        )}
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r bg-card transition-transform duration-200 md:static md:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  )
}
