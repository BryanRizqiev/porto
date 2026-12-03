import type { PortfolioData } from '../data/portfolioData'
import { ArrowUpRight } from './Icons'
import { SectionHeader } from './ui'

type Props = { data: PortfolioData }

export default function AboutSection({ data }: Props) {
  return (
    <section id="about" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Tentang" note={`${data.location} · ${data.timezone}`} />

        <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="reveal glass float rounded-3xl p-6 sm:p-8">
            <p className="text-lg leading-[1.65] text-pretty text-ink sm:text-justify sm:text-xl sm:leading-[1.7]">
              {data.bio}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="reveal glass float rounded-3xl p-6 sm:p-7">
              <h3 className="font-mono text-xs text-ink-mute">Pendidikan</h3>
              <ul className="mt-3 space-y-4">
                {data.education.map((edu) => (
                  <li key={edu.school}>
                    <p className="text-[15px] font-medium text-ink">{edu.school}</p>
                    <p className="mt-0.5 text-sm text-ink-soft">{edu.major}</p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 font-mono text-xs text-ink-mute">
                      <span>{edu.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>IPK {edu.gpa}</span>
                      {edu.link && (
                        <>
                          <span aria-hidden="true">·</span>
                          <a
                            href={edu.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-cobalt underline decoration-cobalt/30 underline-offset-2 hover:decoration-cobalt"
                          >
                            Transkrip
                            <ArrowUpRight className="size-3" />
                          </a>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal glass float rounded-3xl px-6 pt-6 pb-3 sm:px-7 sm:pt-7">
              <h3 className="font-mono text-xs text-ink-mute">Sertifikasi</h3>
              <ul className="mt-2 divide-y divide-ink/10">
                {data.certifications.map((cert) => {
                  const body = (
                    <>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium text-ink transition-colors group-hover:text-cobalt">
                          {cert.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-ink-mute">
                          {cert.issuer} · {cert.year}
                        </span>
                      </span>
                      {cert.link && (
                        <ArrowUpRight className="size-4 shrink-0 text-ink-mute transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt" />
                      )}
                    </>
                  )
                  return (
                    <li key={cert.name}>
                      {cert.link ? (
                        <a href={cert.link} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-3">
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center justify-between gap-4 py-3">{body}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
