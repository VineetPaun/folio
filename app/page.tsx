import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChartBar,
  GlobeHemisphereEast,
  Layout,
  Robot,
} from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Folio | Portfolio builder for non-developers",
  description:
    "Create a polished portfolio from guided answers, AI writing help, and live publishing tools.",
};

const workflowItems = [
  "Answer a guided onboarding flow",
  "Refine each portfolio section",
  "Publish at a clean public URL",
] as const;

const featureItems = [
  {
    title: "Guided setup",
    description: "Turn name, profession, goals, and links into a complete starting portfolio.",
    icon: Layout,
  },
  {
    title: "AI writing help",
    description: "Generate short bio variants with tone controls before saving anything.",
    icon: Robot,
  },
  {
    title: "Public pages",
    description: "Serve every published portfolio from a path like /rahul-sharma.",
    icon: GlobeHemisphereEast,
  },
  {
    title: "Built-in analytics",
    description: "Track public views so creators know when their portfolio gets attention.",
    icon: ChartBar,
  },
] as const;

// HomePage introduces Folio and routes users into auth or dashboard flows.
export default function HomePage() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="font-heading text-lg font-semibold tracking-normal">
            Folio
          </Link>
          <nav aria-label="Primary navigation" className="flex items-center gap-2">
            <Button asChild variant="ghost">
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">
                Start free
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="border-b border-border/70">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="flex max-w-2xl flex-col justify-center gap-7">
            <div className="inline-flex w-fit rounded-md border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Portfolio builder for non-developers
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
                Build a portfolio people can trust in minutes.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Folio helps creators, freelancers, and professionals shape their work into a clean
                portfolio, publish it at a memorable URL, and improve it section by section.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/signup">
                  Create portfolio
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/login">Go to dashboard</Link>
              </Button>
            </div>
          </div>

          <div className="min-h-[420px] rounded-lg border border-border bg-card p-4 shadow-sm">
            <div className="flex h-full flex-col justify-between rounded-md border border-border/80 bg-background p-5">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase text-muted-foreground">
                      Live preview
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">Rahul Sharma</h2>
                  </div>
                  <div className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Published
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    Product designer helping early teams launch clear, useful interfaces.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-md border border-border p-3">
                      <p className="text-2xl font-semibold">12</p>
                      <p className="text-xs text-muted-foreground">Projects</p>
                    </div>
                    <div className="rounded-md border border-border p-3">
                      <p className="text-2xl font-semibold">1.8k</p>
                      <p className="text-xs text-muted-foreground">Views</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {workflowItems.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-md bg-muted p-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {featureItems.map((feature) => {
          const Icon = feature.icon;

          return (
            <article key={feature.title} className="rounded-lg border border-border bg-card p-5">
              <Icon aria-hidden="true" className="mb-4 size-5 text-primary" />
              <h2 className="text-base font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
