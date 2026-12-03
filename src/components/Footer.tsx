import type { PortfolioData } from '../data/portfolioData'

type Props = { data: PortfolioData }

export default function Footer({ data }: Props) {
  const year = new Date().getFullYear()
  return (
    <footer className="px-5 pt-8 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-ink/10 pt-6 font-mono text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {data.name} · Dibangun dengan harapan mendapatkan pekerjaan
        </p>
        <p className="flex gap-5">
          <a href={data.github} target="_blank" rel="noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <a href={data.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href="#top" className="hover:text-ink">
            Ke atas ↑
          </a>
        </p>
      </div>
    </footer>
  )
}
