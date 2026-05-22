import { mutation, query } from "../_generated/server"
import { v } from "convex/values"

export const addProject = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    title: v.string(),
    tagline: v.optional(v.string()),
    problem: v.optional(v.string()),
    yourRole: v.optional(v.string()),
    outcome: v.optional(v.string()),
    toolsUsed: v.optional(v.array(v.string())),
    liveUrl: v.optional(v.string()),
    caseStudyUrl: v.optional(v.string()),
    images: v.optional(v.array(v.string())),
    isFeatured: v.boolean(),
    displayOrder: v.number(),
  },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.db.insert("projects", args)
  },
})

export const updateProject = mutation({
  args: {
    projectId: v.id("projects"),
    title: v.optional(v.string()),
    tagline: v.optional(v.string()),
    problem: v.optional(v.string()),
    yourRole: v.optional(v.string()),
    outcome: v.optional(v.string()),
    toolsUsed: v.optional(v.array(v.string())),
    liveUrl: v.optional(v.string()),
    caseStudyUrl: v.optional(v.string()),
    images: v.optional(v.array(v.string())),
    isFeatured: v.optional(v.boolean()),
    displayOrder: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { projectId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(projectId, filtered)
  },
})

export const deleteProject = mutation({
  args: { projectId: v.id("projects") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.delete(args.projectId)
  },
})

export const getProjectsByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const projects = await ctx.db
      .query("projects")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .collect()

    return projects.sort((a, b) => a.displayOrder - b.displayOrder)
  },
})

export const reorderProjects = mutation({
  args: {
    updates: v.array(
      v.object({
        id: v.id("projects"),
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
