"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  LinkedinLogo,
  GithubLogo,
  XLogo,
  InstagramLogo,
  Globe,
  DribbbleLogo,
  BehanceLogo,
  YoutubeLogo,
} from "@phosphor-icons/react"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

interface SocialLinksEditorProps {
  links: Record<string, string>
  onChange: (links: Record<string, string>) => void
}

const SOCIAL_PLATFORMS: {
  key: string
  label: string
  icon: PhosphorIcon
  placeholder: string
}[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: LinkedinLogo,
    placeholder: "https://linkedin.com/in/you",
  },
  {
    key: "github",
    label: "GitHub",
    icon: GithubLogo,
    placeholder: "https://github.com/you",
  },
  {
    key: "twitter",
    label: "X (Twitter)",
    icon: XLogo,
    placeholder: "https://x.com/you",
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: InstagramLogo,
    placeholder: "https://instagram.com/you",
  },
  {
    key: "website",
    label: "Website",
    icon: Globe,
    placeholder: "https://yoursite.com",
  },
  {
    key: "dribbble",
    label: "Dribbble",
    icon: DribbbleLogo,
    placeholder: "https://dribbble.com/you",
  },
  {
    key: "behance",
    label: "Behance",
    icon: BehanceLogo,
    placeholder: "https://behance.net/you",
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: YoutubeLogo,
    placeholder: "https://youtube.com/@you",
  },
]

export default function SocialLinksEditor({
  links,
  onChange,
}: SocialLinksEditorProps): React.JSX.Element {
  const handleChange = (key: string, value: string): void => {
    onChange({ ...links, [key]: value })
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {SOCIAL_PLATFORMS.map((platform) => {
        const Icon = platform.icon
        return (
          <div key={platform.key} className="space-y-1.5">
            <Label
              htmlFor={`social-${platform.key}`}
              className="flex items-center gap-1.5 text-xs"
            >
              <Icon className="size-3.5" />
              {platform.label}
            </Label>
            <Input
              id={`social-${platform.key}`}
              type="url"
              value={links[platform.key] ?? ""}
              onChange={(e) => handleChange(platform.key, e.target.value)}
              placeholder={platform.placeholder}
              className="text-sm"
            />
          </div>
        )
      })}
    </div>
  )
}
