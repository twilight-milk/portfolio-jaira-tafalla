import { Download, ExternalLink, FileText } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/section-heading'
import { certificates } from '@/lib/portfolio-data'

const headingId = 'certificates-heading'

const linkBase =
  'inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function CertificatesSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Certificates" title="Certificates" />
      <ul className="grid gap-3 sm:grid-cols-2">
        {certificates.map((certificate) => {
          const details = [certificate.issuer, certificate.date].filter(Boolean).join(' · ')

          return (
            <li
              key={certificate.title}
              className="flex flex-col gap-4 rounded-xl border border-border p-4"
            >
              <div className="flex items-start gap-3">
                <FileText aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="font-medium leading-relaxed">{certificate.title}</p>
                  {details && <p className="text-sm text-muted-foreground">{details}</p>}
                </div>
              </div>
              {certificate.scores && (
                <dl className="grid grid-cols-3 gap-2 text-center">
                  {certificate.scores.map((score) => (
                    <div key={score.label} className="rounded-md bg-muted p-2">
                      <dt className="text-xs text-muted-foreground">{score.label}</dt>
                      <dd className="font-semibold">{score.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {certificate.validUntil && (
                <p className="text-sm text-muted-foreground">Valid until {certificate.validUntil}</p>
              )}
              {certificate.file && (
                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href={certificate.file}
                    download
                    aria-label={`Download ${certificate.title} (PDF)`}
                    className={`${linkBase} bg-primary text-primary-foreground hover:bg-primary/90`}
                  >
                    <Download aria-hidden="true" className="size-4" />
                    Download PDF
                  </a>
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${certificate.title} in a new tab`}
                    className={`${linkBase} border border-border hover:bg-muted`}
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                    View
                  </a>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
