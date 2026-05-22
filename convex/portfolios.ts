import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const createPortfolio = mutation({
  args: {
    userId: v.string(),
    slug: v.string(),
    templateSlug: v.string(),
  },
  handler: async (ctx, args): Promise<string> => {
    // Check slug uniqueness
    const existing = await ctx.db
      .query("portfolios")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first()

    if (existing) {
      throw new Error("This URL slug is already taken")
    }

    const portfolioId = await ctx.db.insert("portfolios", {
      userId: args.userId,
      slug: args.slug,
      templateSlug: args.templateSlug,
      theme: {
        accentColor: "#6366f1",
        fontPair: "inter-merriweather",
        darkMode: false,
      },
      isPublished: false,
      pageViews: 0,
      completionPct: 0,
    })

    return portfolioId
  },
})

export const getPortfolioByUserId = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("portfolios")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .first()
  },
})

export const getPortfolioBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("portfolios")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first()
  },
})

export const updatePortfolio = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    templateSlug: v.optional(v.string()),
    theme: v.optional(
      v.object({
        accentColor: v.optional(v.string()),
        fontPair: v.optional(v.string()),
        darkMode: v.optional(v.boolean()),
      })
    ),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    seoKeywords: v.optional(v.array(v.string())),
    ogImageUrl: v.optional(v.string()),
    completionPct: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<void> => {
    const { portfolioId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(portfolioId, filtered)
  },
})

export const publishPortfolio = mutation({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.patch(args.portfolioId, {
      isPublished: true,
      publishedAt: Date.now(),
    })
  },
})

export const unpublishPortfolio = mutation({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args): Promise<void> => {
    await ctx.db.patch(args.portfolioId, {
      isPublished: false,
    })
  },
})

export const checkSlugAvailability = query({
  args: { slug: v.string() },
  handler: async (ctx, args): Promise<boolean> => {
    const existing = await ctx.db
      .query("portfolios")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first()
    return !existing
  },
})

export const validatePortfolio = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    const portfolio = await ctx.db.get(args.portfolioId)
    if (!portfolio) return { valid: false, issues: ["Portfolio not found"] }

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_portfolioId", (q) => q.eq("portfolioId", args.portfolioId))
      .first()

    const issues: string[] = []

    if (!profile) {
      issues.push("Profile is missing")
    } else {
      if (!profile.displayName) issues.push("Display name is required")
      if (!profile.profession) issues.push("Profession is required")
      if (!profile.headline) issues.push("Headline is recommended")
      if (!profile.bio) issues.push("Bio is recommended")
    }

    const experience = await ctx.db
      .query("experience")
      .withIndex("by_portfolioId", (q) => q.eq("portfolioId", args.portfolioId))
      .collect()

    if (experience.length === 0) {
      issues.push("Add at least one experience entry")
    }

    return {
      valid: issues.length === 0,
      issues,
    }
  },
})
