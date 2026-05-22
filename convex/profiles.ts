import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const createProfile = mutation({
  args: {
    portfolioId: v.id("portfolios"),
    displayName: v.string(),
    profession: v.string(),
    professionGroup: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<string> => {
    const profileId = await ctx.db.insert("profiles", {
      portfolioId: args.portfolioId,
      displayName: args.displayName,
      profession: args.profession,
      professionGroup: args.professionGroup,
      links: {},
    })

    return profileId
  },
})

export const getProfileByPortfolioId = query({
  args: { portfolioId: v.id("portfolios") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("profiles")
      .withIndex("by_portfolioId", (q) =>
        q.eq("portfolioId", args.portfolioId)
      )
      .first()
  },
})

export const updateProfile = mutation({
  args: {
    profileId: v.id("profiles"),
    displayName: v.optional(v.string()),
    profession: v.optional(v.string()),
    professionGroup: v.optional(v.string()),
    headline: v.optional(v.string()),
    bio: v.optional(v.string()),
    bioVariant: v.optional(v.string()),
    location: v.optional(v.string()),
    availability: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    coverUrl: v.optional(v.string()),
    links: v.optional(
      v.object({
        linkedin: v.optional(v.string()),
        github: v.optional(v.string()),
        twitter: v.optional(v.string()),
        instagram: v.optional(v.string()),
        website: v.optional(v.string()),
        dribbble: v.optional(v.string()),
        behance: v.optional(v.string()),
        youtube: v.optional(v.string()),
      })
    ),
    contactEmail: v.optional(v.string()),
    whatsappNumber: v.optional(v.string()),
    bookingUrl: v.optional(v.string()),
    openToTags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args): Promise<void> => {
    const { profileId, ...updates } = args
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== undefined)
    )
    await ctx.db.patch(profileId, filtered)
  },
})
