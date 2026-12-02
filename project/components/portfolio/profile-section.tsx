import { Download, Globe, Link, Mail, MapPin, type LucideIcon } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { profile } from '@/lib/portfolio-data'

const headingId = 'profile-heading'

type ContactItem = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  external?: boolean
}

const contactItems: ContactItem[] = [
  { icon: Mail, label: 'Email', value: profile.email, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}` },
  { icon: Globe, label: 'Facebook', value: profile.facebookLabel, href: profile.facebookUrl, external: true },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Link, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedinUrl, external: true },
]

export function ProfileSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Profile" title="Personal Information" />
      <ul className="grid gap-3 sm:grid-cols-2">
        {contactItems.map((item) => (
          <li key={item.label} className="flex items-start gap-3 rounded-xl border border-border p-4">
            <item.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="break-words font-medium text-teal-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-teal-400"
                >
                  {item.value}
                </a>
              ) : (
                <p className="font-medium">{item.value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <a
        href="/cv/Jaira_Tafalla_CV.pdf"
        download
        className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Download aria-hidden="true" className="size-4" />
        Download CV (PDF)
      </a>
    </section>
  )
}
