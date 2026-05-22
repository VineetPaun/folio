"use client"

import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSession } from "@/lib/auth-client"
import { SpinnerGap, ChartLine, Eye, Users, Globe } from "@phosphor-icons/react"

export default function AnalyticsPage(): React.JSX.Element {
  const { data: session } = useSession()
  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )

  const analytics = useQuery(
    api.analytics.getAnalytics,
    portfolio?._id ? { portfolioId: portfolio._id, daysBack: 30 } : "skip"
  )

  const timeline = useQuery(
    api.analytics.getViewsTimeline,
    portfolio?._id ? { portfolioId: portfolio._id, daysBack: 30 } : "skip"
  )

  if (!portfolio || analytics === undefined) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  const maxViews = timeline
    ? Math.max(...timeline.map((t) => t.views), 1)
    : 1

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Last 30 days</p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Eye className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{portfolio.pageViews}</p>
              <p className="text-xs text-muted-foreground">Total Views</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <ChartLine className="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{analytics?.totalViews ?? 0}</p>
              <p className="text-xs text-muted-foreground">Last 30 Days</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
              <Users className="size-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {Object.keys(analytics?.byReferrer ?? {}).length}
              </p>
              <p className="text-xs text-muted-foreground">Referrers</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <Globe className="size-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {Object.keys(analytics?.byCountry ?? {}).length}
              </p>
              <p className="text-xs text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      {timeline && timeline.length > 0 && (
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Views Over Time</h2>
          <div className="flex h-48 items-end gap-1">
            {timeline.map((day) => (
              <div
                key={day.date}
                className="group relative flex-1"
                title={`${day.date}: ${day.views} views`}
              >
                <div
                  className="mx-auto w-full max-w-[20px] rounded-t bg-primary/70 transition-all hover:bg-primary"
                  style={{
                    height: `${Math.max((day.views / maxViews) * 100, 2)}%`,
                  }}
                />
                {/* Tooltip */}
                <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100">
                  {day.views}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>{timeline[0]?.date?.slice(5)}</span>
            <span>{timeline[timeline.length - 1]?.date?.slice(5)}</span>
          </div>
        </div>
      )}

      {/* Top referrers */}
      {analytics?.byReferrer && Object.keys(analytics.byReferrer).length > 0 && (
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Top Referrers</h2>
          <div className="space-y-2">
            {Object.entries(analytics.byReferrer)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 10)
              .map(([referrer, count]) => (
                <div key={referrer} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                  <span className="truncate text-sm">{referrer}</span>
                  <span className="ml-2 text-sm font-medium text-muted-foreground">{count}</span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Device breakdown */}
      {analytics?.byDevice && Object.keys(analytics.byDevice).length > 0 && (
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Devices</h2>
          <div className="flex gap-4">
            {Object.entries(analytics.byDevice).map(([device, count]) => (
              <div key={device} className="flex-1 rounded-lg bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs capitalize text-muted-foreground">{device}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
