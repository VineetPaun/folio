import { mutation, query } from "../_generated/server"
import { v } from "convex/values"

export const addAchievement = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    title: v.string(),
    issuer: v.optional(v.string()),
    awardedAt: v.optional(v.number()),
    description: v.optional(v.string()),
    badgeUrl: v.optional(v.string()),
    displayOrder: v.number(),
  },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.db.insert("achievements", args)
  },
})

export const updateAchievement = mutation({
  args: {
    achievementId: v.id("achievements"),
    title: v.optional(v.string()),
    issuer: v.optional(v.string()),
    awardedAt: v.optional(v.number()),
    description: v.optional(v.string()),
    badgeUrl: v.optional(v.string()),
    displayOrder: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { achievementId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(achievementId, filtered)
  },
})

export const deleteAchievement = mutation({
  args: { achievementId: v.id("achievements") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.delete(args.achievementId)
  },
})

export const getAchievementsByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const achievements = await ctx.db
      .query("achievements")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .collect()

    return achievements.sort((a, b) => a.displayOrder - b.displayOrder)
  },
})
