import { SectionHeading } from '@/components/portfolio/section-heading'
import { softSkills } from '@/lib/portfolio-data'

const headingId = 'soft-skills-heading'

export function SoftSkillsSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Soft skills" title="Soft Skills" />
      <ol className="grid gap-4">
        {softSkills.map((skill, index) => (
          <li key={skill} className="flex gap-4 rounded-xl border border-border p-5">
            <span aria-hidden="true" className="font-semibold text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="leading-relaxed">{skill}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
