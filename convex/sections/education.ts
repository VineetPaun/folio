import { mutation, query } from "../_generated/server"
import { v } from "convex/values"

export const addEducation = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    degree: v.string(),
    institution: v.string(),
    startYear: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isOngoing: v.boolean(),
    grade: v.optional(v.string()),
    activities: v.optional(v.string()),
    institutionLogoUrl: v.optional(v.string()),
    displayOrder: v.number(),
  },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.db.insert("education", args)
  },
})

export const updateEducation = mutation({
  args: {
    educationId: v.id("education"),
    degree: v.optional(v.string()),
    institution: v.optional(v.string()),
    startYear: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isOngoing: v.optional(v.boolean()),
    grade: v.optional(v.string()),
    activities: v.optional(v.string()),
    institutionLogoUrl: v.optional(v.string()),
    displayOrder: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { educationId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(educationId, filtered)
  },
})

export const deleteEducation = mutation({
  args: { educationId: v.id("education") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.delete(args.educationId)
  },
})

export const getEducationByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const entries = await ctx.db
      .query("education")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .collect()

    return entries.sort((a, b) => a.displayOrder - b.displayOrder)
  },
})
