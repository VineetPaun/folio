import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const logPageView = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    visitorId: v.optional(v.string()),
    referrer: v.optional(v.string()),
    countryCode: v.optional(v.string()),
    city: v.optional(v.string()),
    deviceType: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.insert("pageViews", {
      ...args,
      viewedAt: Date.now(),
    })

    // Increment portfolio view count
    const portfolio = await ctx.db.get(args.portfolioId)
    if (portfolio) {
      await ctx.db.patch(args.portfolioId, {
        pageViews: portfolio.pageViews + 1,
      })
    }
  },
})

export const getAnalytics = query({
  args: {
    portfolioId: v.id("portfolios"),
    daysBack: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const daysBack = args.daysBack ?? 30
    const cutoff = Date.now() - daysBack * 24 * 60 * 60 * 1000

    const views = await ctx.db
      .query("pageViews")
      .withIndex("by_portfolioId_viewedAt", (q) =>
        q.eq("portfolioId", args.portfolioId).gte("viewedAt", cutoff)
      )
      .collect()

    // Aggregate by date
    const byDate: Record<string, number> = {}
    const byReferrer: Record<string, number> = {}
    const byDevice: Record<string, number> = {}
    const byCountry: Record<string, number> = {}

    for (const view of views) {
      const date = new Date(view.viewedAt).toISOString().split("T")[0]!
      byDate[date] = (byDate[date] ?? 0) + 1

      if (view.referrer) {
        byReferrer[view.referrer] = (byReferrer[view.referrer] ?? 0) + 1
      }

      if (view.deviceType) {
        byDevice[view.deviceType] = (byDevice[view.deviceType] ?? 0) + 1
      }

      if (view.countryCode) {
        byCountry[view.countryCode] = (byCountry[view.countryCode] ?? 0) + 1
      }
    }

    return {
      totalViews: views.length,
      byDate,
      byReferrer,
      byDevice,
      byCountry,
    }
  },
})

export const getViewsTimeline = query({
  args: {
    portfolioId: v.id("portfolios"),
    daysBack: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const daysBack = args.daysBack ?? 30
    const cutoff = Date.now() - daysBack * 24 * 60 * 60 * 1000

    const views = await ctx.db
      .query("pageViews")
      .withIndex("by_portfolioId_viewedAt", (q) =>
        q.eq("portfolioId", args.portfolioId).gte("viewedAt", cutoff)
      )
      .collect()

    // Create daily counts for the entire range
    const timeline: { date: string; views: number }[] = []
    for (let i = daysBack - 1; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0]!
      const count = views.filter(
        (v) => new Date(v.viewedAt).toISOString().split("T")[0]! === date
      ).length
      timeline.push({ date, views: count })
    }

    return timeline
  },
})
