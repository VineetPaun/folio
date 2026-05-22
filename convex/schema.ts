import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({

  portfolios: defineTable({
    userId: v.string(),                  // BetterAuth user id
    slug: v.string(),                     // e.g. "rahul-sharma" — unique, used in /[slug] route
    customDomain: v.optional(v.string()),
    templateSlug: v.string(),            // e.g. "visual-first"
    theme: v.object({
      accentColor: v.optional(v.string()),
      fontPair: v.optional(v.string()),
      darkMode: v.optional(v.boolean()),
    }),
    isPublished: v.boolean(),
    publishedAt: v.optional(v.number()),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    seoKeywords: v.optional(v.array(v.string())),
    ogImageUrl: v.optional(v.string()),
    pageViews: v.number(),
    completionPct: v.number(),
  })
  .index("by_userId", ["userId"])
  .index("by_slug", ["slug"]),

  profiles: defineTable({
    portfolioId: v.id("portfolios"),
    displayName: v.string(),
    profession: v.string(),
    professionGroup: v.optional(v.string()),
    headline: v.optional(v.string()),
    bio: v.optional(v.string()),
    bioVariant: v.optional(v.string()),  // "professional" | "casual" | "punchy"
    location: v.optional(v.string()),
    availability: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    coverUrl: v.optional(v.string()),
    links: v.object({
      linkedin: v.optional(v.string()),
      github: v.optional(v.string()),
      twitter: v.optional(v.string()),
      instagram: v.optional(v.string()),
      website: v.optional(v.string()),
      dribbble: v.optional(v.string()),
      behance: v.optional(v.string()),
      youtube: v.optional(v.string()),
    }),
    contactEmail: v.optional(v.string()),
    whatsappNumber: v.optional(v.string()),
    bookingUrl: v.optional(v.string()),
    openToTags: v.optional(v.array(v.string())),
  })
  .index("by_portfolioId", ["portfolioId"]),

  skills: defineTable({
    portfolioId: v.id("portfolios"),
    name: v.string(),
    category: v.optional(v.string()),    // "technical" | "tools" | "soft" | "language"
    proficiency: v.optional(v.string()), // "beginner" | "intermediate" | "advanced" | "expert"
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  experience: defineTable({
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
  })
  .index("by_portfolioId", ["portfolioId"]),

  education: defineTable({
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
  })
  .index("by_portfolioId", ["portfolioId"]),

  projects: defineTable({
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
  })
  .index("by_portfolioId", ["portfolioId"]),

  achievements: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    issuer: v.optional(v.string()),
    awardedAt: v.optional(v.number()),   // unix timestamp
    description: v.optional(v.string()),
    badgeUrl: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  testimonials: defineTable({
    portfolioId: v.id("portfolios"),
    quote: v.string(),
    personName: v.string(),
    personTitle: v.optional(v.string()),
    personCompany: v.optional(v.string()),
    personPhotoUrl: v.optional(v.string()),
    relation: v.optional(v.string()),
    isFeatured: v.boolean(),
    isApproved: v.boolean(),
    requestToken: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_requestToken", ["requestToken"]),

  blogPosts: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    slug: v.string(),
    content: v.optional(v.string()),     // markdown
    coverImageUrl: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    status: v.string(),                  // "draft" | "published"
    publishedAt: v.optional(v.number()),
    readingTimeMins: v.optional(v.number()),
    views: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_portfolioId_slug", ["portfolioId", "slug"]),

  galleryImages: defineTable({
    portfolioId: v.id("portfolios"),
    imageUrl: v.string(),
    caption: v.optional(v.string()),
    altText: v.optional(v.string()),
    layoutStyle: v.string(),             // "grid" | "masonry" | "slideshow"
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  pageViews: defineTable({
    portfolioId: v.id("portfolios"),
    visitorId: v.optional(v.string()),
    referrer: v.optional(v.string()),
    countryCode: v.optional(v.string()),
    city: v.optional(v.string()),
    deviceType: v.optional(v.string()),
    viewedAt: v.number(),               // unix timestamp
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_portfolioId_viewedAt", ["portfolioId", "viewedAt"]),

  agentSessions: defineTable({
    userId: v.string(),
    portfolioId: v.optional(v.id("portfolios")),
    messages: v.array(v.object({
      role: v.string(),                  // "user" | "assistant"
      content: v.string(),
      ts: v.number(),
    })),
    currentStep: v.optional(v.string()),
    completionPct: v.number(),
  })
  .index("by_userId", ["userId"]),

});
