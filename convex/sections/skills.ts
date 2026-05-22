import { mutation, query } from "../_generated/server"
import { v } from "convex/values"

export const addSkill = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    name: v.string(),
    category: v.optional(v.string()),
    proficiency: v.optional(v.string()),
    displayOrder: v.number(),
  },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.db.insert("skills", args)
  },
})

export const updateSkill = mutation({
  args: {
    skillId: v.id("skills"),
    name: v.optional(v.string()),
    category: v.optional(v.string()),
    proficiency: v.optional(v.string()),
    displayOrder: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { skillId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(skillId, filtered)
  },
})

export const deleteSkill = mutation({
  args: { skillId: v.id("skills") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.delete(args.skillId)
  },
})

export const getSkillsByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const skills = await ctx.db
      .query("skills")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .collect()

    return skills.sort((a, b) => a.displayOrder - b.displayOrder)
  },
})

export const reorderSkills = mutation({
  args: {
    updates: v.array(
      v.object({
        id: v.id("skills"),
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
