import { ArrowUpRight } from 'lucide-react'

import { TagList } from '@/components/portfolio/tag-list'
import type { Project } from '@/lib/portfolio-data'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border">
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={project.altText ?? project.title}
          loading="lazy"
          className="aspect-video w-full object-cover"
        />
      )}
      {project.images && (
        <ul className="grid grid-cols-2 gap-2 border-b border-border bg-muted p-2">
          {project.images.map((image) => (
            <li key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-md bg-background object-contain"
              />
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-1">
          {project.isMainProject && (
            <span className="inline-flex w-fit rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-900 dark:bg-teal-900 dark:text-teal-100">
              Main project
            </span>
          )}
          <p className="text-sm text-muted-foreground">{project.date}</p>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          {project.subtitle && <p className="text-muted-foreground">{project.subtitle}</p>}
          {project.role && <p className="text-sm font-medium text-teal-900 dark:text-teal-100">{project.role}</p>}
        </div>
        <p className="leading-relaxed text-muted-foreground">{project.description}</p>
        {project.skillNote && <p className="leading-relaxed text-muted-foreground">{project.skillNote}</p>}
        <TagList items={project.tags} label={`${project.title} focus areas`} />
        {project.referenceLinks && (
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {project.referenceLinks.map((reference) => (
              <li key={reference.url}>
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-teal-400"
                >
                  {reference.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <a
          href={project.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-teal-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring dark:text-teal-400"
        >
          {project.linkLabel ?? 'Visit project'}
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  )
}
