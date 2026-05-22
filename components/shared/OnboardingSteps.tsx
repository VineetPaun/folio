"use client"

import { Check } from "@phosphor-icons/react"

interface OnboardingStepsProps {
  currentStep: number
  totalSteps: number
  labels: string[]
}

export default function OnboardingSteps({
  currentStep,
  totalSteps,
  labels,
}: OnboardingStepsProps): React.JSX.Element {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1
        const isCompleted = step < currentStep
        const isActive = step === currentStep

        return (
          <div key={step} className="flex items-center gap-2">
            {/* Step circle */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex size-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300 ${
                  isCompleted
                    ? "border-primary bg-primary text-primary-foreground"
                    : isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-muted-foreground/30 text-muted-foreground/50"
                }`}
              >
                {isCompleted ? (
                  <Check className="size-4" weight="bold" />
                ) : (
                  step
                )}
              </div>
              <span
                className={`text-xs font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : isCompleted
                      ? "text-primary"
                      : "text-muted-foreground/50"
                }`}
              >
                {labels[i]}
              </span>
            </div>

            {/* Connector line */}
            {step < totalSteps && (
              <div
                className={`h-0.5 w-12 transition-colors duration-300 ${
                  isCompleted ? "bg-primary" : "bg-muted-foreground/20"
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
