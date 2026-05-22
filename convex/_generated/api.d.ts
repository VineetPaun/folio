/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as analytics from "../analytics.js";
import type * as auth from "../auth.js";
import type * as http from "../http.js";
import type * as portfolios from "../portfolios.js";
import type * as profiles from "../profiles.js";
import type * as sections_achievements from "../sections/achievements.js";
import type * as sections_education from "../sections/education.js";
import type * as sections_experience from "../sections/experience.js";
import type * as sections_projects from "../sections/projects.js";
import type * as sections_skills from "../sections/skills.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  analytics: typeof analytics;
  auth: typeof auth;
  http: typeof http;
  portfolios: typeof portfolios;
  profiles: typeof profiles;
  "sections/achievements": typeof sections_achievements;
  "sections/education": typeof sections_education;
  "sections/experience": typeof sections_experience;
  "sections/projects": typeof sections_projects;
  "sections/skills": typeof sections_skills;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
};
