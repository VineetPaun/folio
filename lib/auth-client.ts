import { createAuthClient } from "better-auth/react"
import { convexClient } from "@convex-dev/better-auth/client/plugins"

// authClient uses the current origin so BetterAuth cookies and callbacks stay on this app.
export const authClient = createAuthClient({
  plugins: [convexClient()],
})

export const { useSession, signIn, signUp, signOut } = authClient
