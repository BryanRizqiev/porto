import type { PortfolioData } from '../data/portfolioData'
import { ArrowDown, GitHub, LinkedIn, Mail } from './Icons'

type Props = { data: PortfolioData }

const factBorders = [
  '',
  'border-l',
  'border-t md:border-t-0 md:border-l',
  'border-t border-l md:border-t-0',
]

export default function HeroSection({ data }: Props) {
  const words = data.name.split(' ')
  const lastName = words.length > 1 ? words.pop() : ''
  const firstLine = words.join(' ')
  const initials = data.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 3)

  const edu = data.education[0]
  const facts = [
    ...data.stats.map((s) => ({ value: s.value, label: s.label })),
    ...(edu ? [{ value: edu.gpa, label: `IPK · ${edu.major}` }] : []),
    { value: String(data.certifications.length), label: 'Sertifikasi' },
  ].slice(0, 4)

  return (
    <section id="top" className="px-5 pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <div className="rise flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-mute">
            <span className="glass inline-flex items-center rounded-full px-3 py-1.5 text-ink-soft">
              {data.availability.status}
            </span>
            <span>{data.availability.detail.join(' · ')}</span>
            <span>{data.location}</span>
          </div>

          <h1
            className="rise mt-7 font-serif text-[clamp(3.5rem,10.5vw,8.75rem)] leading-[0.86] tracking-[-0.025em] text-ink"
            style={{ animationDelay: '80ms' }}
          >
            {firstLine}
            {lastName && (
              <>
                <br />
                {lastName}
              </>
            )}
          </h1>

          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-pretty text-ink-soft sm:text-xl sm:leading-relaxed"
            style={{ animationDelay: '160ms' }}
          >
            <span className="font-medium text-ink">{data.title}.</span> {data.tagline}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-2.5" style={{ animationDelay: '240ms' }}>
            <a href={data.cv} className="btn btn-ink" download>
              <ArrowDown />
              Unduh CV
            </a>
            <a href={`mailto:${data.email}`} className="btn btn-glass glass">
              <Mail />
              Email
            </a>
            <a href={data.github} target="_blank" rel="noreferrer" className="btn btn-glass glass">
              <GitHub />
              GitHub
            </a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="btn btn-glass glass">
              <LinkedIn />
              LinkedIn
            </a>
          </div>
        </div>

        <figure className="order-first w-32 sm:w-44 lg:order-none lg:w-72 xl:w-80">
          {/* animasi dipasang di elemen kaca langsung: opacity di parent bikin backdrop-filter "kosong" */}
          <div className="rise glass float rounded-[1.75rem] p-1.5 lg:rounded-[2.25rem] lg:p-2" style={{ animationDelay: '120ms' }}>
            {data.photo ? (
              <img
                src={data.photo}
                alt={`Foto ${data.name}`}
                width={1200}
                height={1300}
                className="aspect-[4/5] w-full rounded-[1.375rem] object-cover object-top lg:rounded-[1.75rem]"
              />
            ) : (
              <div className="grid aspect-[4/5] w-full place-items-center rounded-[1.375rem] bg-cobalt font-serif text-5xl text-white lg:rounded-[1.75rem] lg:text-7xl">
                {initials}
              </div>
            )}
          </div>
        </figure>
      </div>

      <dl
        className="rise glass float mx-auto mt-14 grid max-w-6xl grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4 lg:mt-20"
        style={{ animationDelay: '320ms' }}
      >
        {facts.map((fact, i) => (
          <div key={fact.label} className={`border-ink/10 px-5 py-5 sm:px-7 sm:py-6 ${factBorders[i]}`}>
            <dt className="font-mono text-xs text-ink-mute">{fact.label}</dt>
            <dd className="mt-2 font-serif text-4xl leading-none text-ink sm:text-5xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
