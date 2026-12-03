type SectionHeaderProps = { title: string; note?: string }

export function SectionHeader({ title, note }: SectionHeaderProps) {
  return (
    <div className="reveal mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink/10 pb-4 sm:mb-10">
      <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.01em] text-ink sm:text-6xl">{title}</h2>
      {note && <p className="font-mono text-xs text-ink-mute">{note}</p>}
    </div>
  )
}

type TagListProps = { tags: string[]; className?: string }

export function TagList({ tags, className = '' }: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-ink/10 bg-white/45 px-2.5 py-1 font-mono text-[11px] leading-none text-ink-soft"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
