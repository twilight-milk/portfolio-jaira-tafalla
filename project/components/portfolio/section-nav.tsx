import { cn } from '@/lib/utils'
import { type SectionId, sections } from '@/lib/portfolio-data'

type SectionNavProps = {
  activeSection: SectionId
  onSelect: (section: SectionId) => void
}

export function SectionNav({ activeSection, onSelect }: SectionNavProps) {
  return (
    <nav
      aria-label="Select section"
      className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
        {sections.map((section) => {
          const isActive = section.id === activeSection

          return (
            <li key={section.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(section.id)}
                className={cn(
                  'whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                {section.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
