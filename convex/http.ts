import { httpRouter } from "convex/server"
import { createAuth } from "./auth"
import { createClient } from "@convex-dev/better-auth"
import type { DataModel } from "./_generated/dataModel"
import { components } from "./_generated/api"

const authComponent = createClient<DataModel>(components.betterAuth)

const http = httpRouter()

authComponent.registerRoutes(http, createAuth as Parameters<typeof authComponent.registerRoutes>[1], { cors: true })

export default http
