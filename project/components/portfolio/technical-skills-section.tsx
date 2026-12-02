import { SectionHeading } from '@/components/portfolio/section-heading'
import { TagList } from '@/components/portfolio/tag-list'
import { technicalSkillGroups } from '@/lib/portfolio-data'

const headingId = 'technical-heading'

export function TechnicalSkillsSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Technical" title="Technical Skills" />
      <div className="grid gap-6 md:grid-cols-2">
        {technicalSkillGroups.map((group) => (
          <article key={group.category} className="space-y-4 rounded-xl border border-border p-6">
            <h3 className="text-lg font-semibold">{group.category}</h3>
            <TagList items={group.skills} label={`${group.category} skills`} />
          </article>
        ))}
      </div>
    </section>
  )
}
