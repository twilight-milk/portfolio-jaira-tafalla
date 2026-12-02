import { SectionHeading } from '@/components/portfolio/section-heading'
import { TagList } from '@/components/portfolio/tag-list'
import { overview } from '@/lib/portfolio-data'

const headingId = 'overview-heading'

export function OverviewSection() {
  return (
    <section aria-labelledby={headingId} className="max-w-3xl">
      <SectionHeading id={headingId} eyebrow="Overview" title="Description" />
      <div className="space-y-6">
        <p className="text-lg leading-relaxed">{overview.summary}</p>
        <TagList items={overview.focusAreas} label="Focus areas" />
      </div>
    </section>
  )
}
