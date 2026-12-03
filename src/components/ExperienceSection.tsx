import type { PortfolioData } from '../data/portfolioData'
import { SectionHeader, TagList } from './ui'

type Props = { data: PortfolioData }

export default function ExperienceSection({ data }: Props) {
  const firstYear = data.experience.at(-1)?.period.match(/\d{4}/)?.[0]
  const note = `${data.experience.length} posisi${firstYear ? ` · sejak ${firstYear}` : ''}`

  return (
    <section id="experience" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Pengalaman" note={note} />

        <ol className="space-y-5">
          {data.experience.map((exp) => (
            <li
              key={`${exp.company}-${exp.period}`}
              className="reveal glass float grid gap-4 rounded-3xl p-6 sm:p-8 md:grid-cols-[13rem_1fr] md:gap-10"
            >
              <div className="font-mono text-xs leading-relaxed text-ink-mute">
                <p className="text-ink-soft">{exp.period}</p>
                <p>{exp.type}</p>
                <p>{exp.mode}</p>
              </div>

              <div>
                <h3 className="text-xl leading-snug font-medium text-ink sm:text-[1.375rem]">{exp.role}</h3>
                <p className="mt-0.5 text-[15px] text-ink-soft">{exp.company}</p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-pretty text-ink-soft">
                  {exp.description}
                </p>
                <TagList tags={exp.tags} className="mt-5" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
