"use client"

import { useState, useCallback } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Doc } from "@/convex/_generated/dataModel"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import AiBioWriter from "@/components/editor/AiBioWriter"
import SocialLinksEditor from "@/components/editor/SocialLinksEditor"
import {
  SpinnerGap,
  FloppyDisk,
  CheckCircle,
} from "@phosphor-icons/react"

type SocialLinks = Record<string, string>

// ProfileEditorPage loads the active portfolio profile before mounting the editable form.
export default function ProfileEditorPage(): React.JSX.Element {
  const { data: session } = useSession()

  const portfolio = useQuery(
    api.portfolios.getPortfolioByUserId,
    session?.user?.id ? { userId: session.user.id } : "skip"
  )

  const profile = useQuery(
    api.profiles.getProfileByPortfolioId,
    portfolio?._id ? { portfolioId: portfolio._id } : "skip"
  )

  const updateProfile = useMutation(api.profiles.updateProfile)

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <SpinnerGap className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return <ProfileEditorForm key={profile._id} profile={profile} updateProfile={updateProfile} />
}

interface ProfileEditorFormProps {
  profile: Doc<"profiles">
  updateProfile: ReturnType<typeof useMutation<typeof api.profiles.updateProfile>>
}

// ProfileEditorForm owns draft field state and saves only when the user clicks Save.
function ProfileEditorForm({
  profile,
  updateProfile,
}: ProfileEditorFormProps): React.JSX.Element {
  const [displayName, setDisplayName] = useState(profile.displayName ?? "")
  const [profession, setProfession] = useState(profile.profession ?? "")
  const [headline, setHeadline] = useState(profile.headline ?? "")
  const [bio, setBio] = useState(profile.bio ?? "")
  const [location, setLocation] = useState(profile.location ?? "")
  const [availability, setAvailability] = useState(profile.availability ?? "")
  const [contactEmail, setContactEmail] = useState(profile.contactEmail ?? "")
  const [whatsappNumber, setWhatsappNumber] = useState(profile.whatsappNumber ?? "")
  const [bookingUrl, setBookingUrl] = useState(profile.bookingUrl ?? "")
  const [links, setLinks] = useState<SocialLinks>((profile.links ?? {}) as SocialLinks)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = useCallback(async (): Promise<void> => {
    if (!profile?._id) return

    setIsSaving(true)
    setSaved(false)

    try {
      await updateProfile({
        profileId: profile._id,
        displayName: displayName || undefined,
        profession: profession || undefined,
        headline: headline || undefined,
        bio: bio || undefined,
        location: location || undefined,
        availability: availability || undefined,
        contactEmail: contactEmail || undefined,
        whatsappNumber: whatsappNumber || undefined,
        bookingUrl: bookingUrl || undefined,
        links: links as Parameters<typeof updateProfile>[0]["links"],
      })

      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setIsSaving(false)
    }
  }, [
    profile,
    updateProfile,
    displayName,
    profession,
    headline,
    bio,
    location,
    availability,
    contactEmail,
    whatsappNumber,
    bookingUrl,
    links,
  ])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
          <p className="text-muted-foreground">
            Edit your personal information
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-1.5">
          {isSaving ? (
            <SpinnerGap className="size-4 animate-spin" />
          ) : saved ? (
            <CheckCircle className="size-4" weight="fill" />
          ) : (
            <FloppyDisk className="size-4" />
          )}
          {saved ? "Saved!" : "Save"}
        </Button>
      </div>

      {/* Basic Info */}
      <div className="space-y-4 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Basic Information</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="profession">Profession</Label>
            <Input
              id="profession"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              placeholder="e.g. Full Stack Developer"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="A short tagline about you"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. San Francisco, CA"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="availability">Availability</Label>
            <Input
              id="availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="e.g. Open to work"
            />
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-4 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Bio</h2>
        <Textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell visitors about yourself..."
          rows={5}
        />
        <Separator />
        <AiBioWriter
          displayName={displayName}
          profession={profession}
          onBioGenerated={(newBio) => setBio(newBio)}
        />
      </div>

      {/* Contact */}
      <div className="space-y-4 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Contact</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contactEmail">Contact Email</Label>
            <Input
              id="contactEmail"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="hello@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsappNumber">WhatsApp</Label>
            <Input
              id="whatsappNumber"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+1234567890"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="bookingUrl">Booking URL</Label>
          <Input
            id="bookingUrl"
            type="url"
            value={bookingUrl}
            onChange={(e) => setBookingUrl(e.target.value)}
            placeholder="https://calendly.com/you"
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="space-y-4 rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Social Links</h2>
        <SocialLinksEditor links={links} onChange={setLinks} />
      </div>
    </div>
  )
}
