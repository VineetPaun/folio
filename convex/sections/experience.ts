import { mutation, query } from "../_generated/server"
import { v } from "convex/values"

export const addExperience = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    jobTitle: v.string(),
    companyName: v.string(),
    employmentType: v.optional(v.string()),
    location: v.optional(v.string()),
    isRemote: v.boolean(),
    startMonth: v.optional(v.number()),
    startYear: v.number(),
    endMonth: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isCurrent: v.boolean(),
    description: v.optional(v.string()),
    highlights: v.optional(v.array(v.string())),
    companyLogoUrl: v.optional(v.string()),
    displayOrder: v.number(),
  },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.db.insert("experience", args)
  },
})

export const updateExperience = mutation({
  args: {
    experienceId: v.id("experience"),
    jobTitle: v.optional(v.string()),
    companyName: v.optional(v.string()),
    employmentType: v.optional(v.string()),
    location: v.optional(v.string()),
    isRemote: v.optional(v.boolean()),
    startMonth: v.optional(v.number()),
    startYear: v.optional(v.number()),
    endMonth: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isCurrent: v.optional(v.boolean()),
    description: v.optional(v.string()),
    highlights: v.optional(v.array(v.string())),
    companyLogoUrl: v.optional(v.string()),
    displayOrder: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { experienceId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(experienceId, filtered)
  },
})

export const deleteExperience = mutation({
  args: { experienceId: v.id("experience") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.delete(args.experienceId)
  },
})

export const getExperienceByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const entries = await ctx.db
      .query("experience")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .collect()

    return entries.sort((a, b) => a.displayOrder - b.displayOrder)
  },
})

export const reorderExperience = mutation({
  args: {
    updates: v.array(
      v.object({
        id: v.id("experience"),
        displayOrder: v.number(),
      })
    ),
  },
  handler: async (ctx, args): Promise<void> => {
    for (const update of args.updates) {
      await ctx.db.patch(update.id, { displayOrder: update.displayOrder })
    }
  },
})
