type TagListProps = {
  items: string[]
  label: string
}

export function TagList({ items, label }: TagListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-muted px-3 py-1 text-sm text-foreground">
          {item}
        </li>
      ))}
    </ul>
  )
}
