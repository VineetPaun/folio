import { betterAuth } from "better-auth"
import { convex } from "@convex-dev/better-auth/plugins"
import { createClient } from "@convex-dev/better-auth"
import type { DataModel } from "./_generated/dataModel"
import { components } from "./_generated/api"
import authConfig from "./auth.config"

const authComponent = createClient<DataModel>(components.betterAuth)

// getRequiredEnv keeps Convex auth failures explicit instead of falling back to unsafe defaults.
const getRequiredEnv = (key: string): string => {
  const value = process.env[key]

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }

  return value
}

// createAuth configures BetterAuth for Convex HTTP routes and server-side helpers.
export const createAuth = (ctx: unknown) => {
  const siteUrl = process.env.SITE_URL ?? getRequiredEnv("BETTER_AUTH_URL")

  return betterAuth({
    baseURL: siteUrl,
    secret: getRequiredEnv("BETTER_AUTH_SECRET"),
    database: authComponent.adapter(ctx as Parameters<typeof authComponent.adapter>[0]),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false,
    },
    socialProviders: {
      google: {
        clientId: getRequiredEnv("GOOGLE_CLIENT_ID"),
        clientSecret: getRequiredEnv("GOOGLE_CLIENT_SECRET"),
        redirectURI: `${siteUrl}/api/auth/callback/google`,
      },
    },
    trustedOrigins: [siteUrl],
    plugins: [convex({ authConfig })],
  })
}

export const { getAuthUser, safeGetAuthUser, clientApi } = authComponent

export const { getAuthUser: getAuthUserQuery } = authComponent.clientApi()
