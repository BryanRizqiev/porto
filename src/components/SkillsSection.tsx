import type { PortfolioData } from '../data/portfolioData'
import { SectionHeader } from './ui'

type Props = { data: PortfolioData }

type Level = 'Dasar' | 'Menengah' | 'Mahir' | 'Sangat Mahir'

const levels: Level[] = ['Dasar', 'Menengah', 'Mahir', 'Sangat Mahir']

function Meter({ level }: { level: Level }) {
  const filled = levels.indexOf(level) + 1
  return (
    <span className="flex gap-1" role="img" aria-label={`${level}, ${filled} dari ${levels.length}`}>
      {levels.map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-5 rounded-full ${i < filled ? 'bg-cobalt' : 'bg-ink/10'}`}
        />
      ))}
    </span>
  )
}

export default function SkillsSection({ data }: Props) {
  return (
    <section id="skills" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Keahlian"
          note={`${data.skills.length} keahlian inti · ${data.techTags.length} alat`}
        />

        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <ul className="reveal glass float divide-y divide-ink/10 rounded-3xl px-6 py-2 sm:px-7">
            {data.skills.map((skill) => (
              <li key={skill.name} className="flex items-center justify-between gap-4 py-3.5">
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium text-ink">{skill.name}</span>
                  <span className="mt-0.5 block font-mono text-xs text-ink-mute sm:hidden" aria-hidden="true">
                    {skill.level}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="hidden w-[5.5rem] text-right font-mono text-xs text-ink-mute sm:inline" aria-hidden="true">
                    {skill.level}
                  </span>
                  <Meter level={skill.level as Level} />
                </span>
              </li>
            ))}
          </ul>

          <div className="reveal glass float flex flex-col self-start rounded-3xl p-6 sm:p-7">
            <h3 className="font-mono text-xs text-ink-mute">Tech stack</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {data.techTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/10 bg-white/50 px-3 py-1.5 text-sm text-ink"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-ink/10 pt-5">
              <h3 className="font-mono text-xs text-ink-mute">Skala</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {levels.map((level) => (
                  <li key={level} className="flex items-center gap-2.5 font-mono text-xs text-ink-soft">
                    <Meter level={level} />
                    {level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
