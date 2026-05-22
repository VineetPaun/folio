"use client"

import type { ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import DashboardSidebar from "@/components/editor/DashboardSidebar"
import { SpinnerGap } from "@phosphor-icons/react"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}): React.JSX.Element {
  const router = useRouter()
  const { data: session, isPending: isSessionPending } = useSession()

  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )

  // Loading state
  if (isSessionPending || portfolio === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  // Not authenticated
  if (!session) {
    router.push("/login")
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  // No portfolio — redirect to onboarding (unless already there)
  if (!portfolio && typeof window !== "undefined") {
    const pathname = window.location.pathname
    if (!pathname.includes("/onboarding")) {
      router.push("/onboarding")
      return (
        <div className="flex min-h-screen items-center justify-center">
          <SpinnerGap className="size-8 animate-spin text-primary" />
        </div>
      )
    }
    // Already on onboarding, render without sidebar
    return <>{children}</>
  }

  return (
    <div className="flex min-h-screen bg-background">
      {portfolio && (
        <DashboardSidebar
          portfolioId={portfolio._id}
          slug={portfolio.slug}
          isPublished={portfolio.isPublished}
        />
      )}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
