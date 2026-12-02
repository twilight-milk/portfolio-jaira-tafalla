import { ProjectCard } from '@/components/portfolio/project-card'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { projects } from '@/lib/portfolio-data'

const headingId = 'projects-heading'

export function ProjectsSection() {
  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId} eyebrow="Projects" title="Academic Projects" />
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title} className={project.isMainProject ? 'md:col-span-2' : undefined}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
