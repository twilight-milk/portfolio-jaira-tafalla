import { SectionHeading } from '@/components/portfolio/section-heading'
import { TagList } from '@/components/portfolio/tag-list'
import { education } from '@/lib/portfolio-data'

const headingId = 'education-heading'

export function EducationSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Education" title="Educational Background" />
      <article className="overflow-hidden rounded-xl border border-border">
        <img
          src={education.imageSrc}
          alt={education.imageAlt}
          width={1200}
          height={630}
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
        <div className="p-6 md:p-8">
          <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">{education.degree}</h3>
              <p className="text-muted-foreground">{education.school}</p>
              <p className="text-sm text-muted-foreground">{education.location}</p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{education.date}</p>
          </header>
          <h4 className="mt-6 mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Relevant Coursework
          </h4>
          <TagList items={education.coursework} label="Relevant coursework" />
        </div>
      </article>
    </section>
  )
}
