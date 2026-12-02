import { MapPin } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { internships } from '@/lib/portfolio-data'

const headingId = 'internship-heading'

export function InternshipSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Internship" title="Internship Experience" />
      <div className="space-y-6">
        {internships.map((internship) => (
          <article
            key={`${internship.company}-${internship.role}`}
            className="rounded-xl border border-border p-6 md:p-8"
          >
            <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">{internship.role}</h3>
                <p className="text-muted-foreground">{internship.company}</p>
                <p className="text-sm text-muted-foreground">{internship.location}</p>
                <a
                  href={internship.addressUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-sm font-medium text-teal-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-teal-400"
                >
                  <MapPin aria-hidden="true" className="size-4" />
                  View {internship.company} address on Google Maps
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
              <p className="text-sm font-medium text-muted-foreground">{internship.period}</p>
            </header>
            <div className="mt-6 space-y-4 leading-relaxed">
              <p className="font-medium">Executed:</p>
              <ul className="list-disc space-y-2 pl-5">
                {internship.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {internship.photos.map((photo) => (
                <li key={photo.src} className="overflow-hidden rounded-lg border border-border">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
