import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Tentang', id: 'about' },
  { label: 'Pengalaman', id: 'experience' },
  { label: 'Proyek', id: 'projects' },
  { label: 'Keahlian', id: 'skills' },
  { label: 'Kontak', id: 'contact' },
]

export default function Navbar({ name }: { name: string }) {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  const parts = name.split(' ')
  const shortName = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1]}` : name

  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const { id } of navItems) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="glass glass-dense mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full pr-2 pl-5">
        <a href="#top" className="font-serif text-[1.375rem] leading-none text-ink">
          {shortName}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'bg-white text-ink shadow-[0_1px_2px_rgb(18_20_24/0.08)]'
                    : 'text-ink-soft hover:bg-white/55 hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <a href="#contact" className="btn btn-ink hidden h-10 md:inline-flex">
          Hubungi Saya
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-ink hover:bg-white/60 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-200 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-200 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi utama"
          className="glass glass-dense mx-auto mt-2 max-w-5xl rounded-3xl p-2 md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`block rounded-2xl px-4 py-3 text-[15px] ${
                active === item.id ? 'bg-white text-ink' : 'text-ink-soft hover:bg-white/60'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
