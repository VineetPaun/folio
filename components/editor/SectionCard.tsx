import Link from "next/link"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { ArrowRight } from "@phosphor-icons/react"

interface SectionCardProps {
  title: string
  description: string
  icon: PhosphorIcon
  href: string
  completion: number
  count?: number
}

export default function SectionCard({
  title,
  description,
  icon: Icon,
  href,
  completion,
  count,
}: SectionCardProps): React.JSX.Element {
  return (
    <Link href={href} className="group">
      <div className="relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {/* Completion gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-1 bg-muted"
          aria-hidden="true"
        >
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <Icon className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {count !== undefined && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                {count}
              </span>
            )}
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>

        {/* Completion text */}
        <div className="mt-3 text-xs text-muted-foreground">
          {completion === 100 ? (
            <span className="text-green-600 dark:text-green-400">
              ✓ Complete
            </span>
          ) : completion > 0 ? (
            <span>{completion}% complete</span>
          ) : (
            <span>Not started</span>
          )}
        </div>
      </div>
    </Link>
  )
}
