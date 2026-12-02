import { profile } from '@/lib/portfolio-data'

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-10">
        <p className="text-sm font-medium text-muted-foreground">Portfolio</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{profile.name}</h1>
        <p className="text-lg text-muted-foreground">{profile.headline}</p>
      </div>
    </header>
  )
}
