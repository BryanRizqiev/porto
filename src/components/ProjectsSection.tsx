import type { PortfolioData } from '../data/portfolioData'
import { ArrowUpRight } from './Icons'
import { SectionHeader, TagList } from './ui'

type Props = { data: PortfolioData }

export default function ProjectsSection({ data }: Props) {
  return (
    <section id="projects" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Proyek" note={`${data.projects.length} proyek pilihan`} />

        <div className="grid gap-5 md:grid-cols-2">
          {data.projects.map((project) => {
            const [primary] = project.links
            return (
              <article
                key={project.name}
                className={`reveal glass float group relative flex flex-col rounded-3xl p-6 sm:p-7 ${
                  primary ? 'float-hover hover:bg-white/55' : ''
                }`}
              >
                <p className="font-mono text-xs text-ink-mute">{project.role}</p>

                <h3 className="mt-5 font-serif text-[2rem] leading-[1.05] text-ink sm:text-[2.25rem]">
                  {primary ? (
                    // seluruh kartu bisa diklik lewat ::after; link lain di bawah ditaruh di atasnya (z-10)
                    <a
                      href={primary.url}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors duration-200 group-hover:text-cobalt after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-pretty text-ink-soft">{project.description}</p>

                <div className="mt-auto pt-6">
                  <TagList tags={project.tags} />

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4 font-mono text-xs">
                    {project.links.length > 0 ? (
                      project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="relative z-10 inline-flex items-center gap-1 text-ink-soft underline decoration-ink/15 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3" />
                        </a>
                      ))
                    ) : (
                      <span className="text-ink-mute">{project.note}</span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
