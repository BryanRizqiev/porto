import { useState } from 'react'
import type { ReactNode } from 'react'
import type { PortfolioData } from '../data/portfolioData'
import { ArrowUpRight, GitHub, LinkedIn, Mail, WhatsApp } from './Icons'
import { SectionHeader } from './ui'

type Props = { data: PortfolioData }

function handleOf(url: string) {
  try {
    return new URL(url).pathname.split('/').filter(Boolean).pop() ?? url
  } catch {
    return url
  }
}

const fieldClass =
  'w-full rounded-2xl border border-ink/10 bg-white/55 px-4 py-3 text-[15px] text-ink placeholder:text-ink-mute/80 transition-[border-color,background-color,box-shadow] duration-200 focus:border-cobalt/60 focus:bg-white/85 focus:shadow-[0_0_0_4px_rgb(36_72_236/0.12)] focus:outline-none'

export default function ContactSection({ data }: Props) {
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  // Format nomor WhatsApp (0 di depan → 62, buang karakter non-digit)
  const cleanPhone = data.phone.replace(/[^0-9]/g, '')
  const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone
  const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(`Halo ${data.name}, saya tertarik dengan portofolio Anda dan ingin berkolaborasi.`)}`

  const channels: { label: string; value: string; href: string; icon: ReactNode; external?: boolean }[] = [
    { label: 'Email', value: data.email, href: `mailto:${data.email}`, icon: <Mail /> },
    { label: 'WhatsApp', value: data.phone, href: waUrl, icon: <WhatsApp />, external: true },
    { label: 'LinkedIn', value: handleOf(data.linkedin), href: data.linkedin, icon: <LinkedIn />, external: true },
    { label: 'GitHub', value: handleOf(data.github), href: data.github, icon: <GitHub />, external: true },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Pesan dari ${form.name} via Portofolio`)
    const body = encodeURIComponent(
      `Halo ${data.name},\n\n` +
      `Saya ${form.name} ingin menyampaikan pesan berikut:\n\n` +
      `${form.message}\n\n` +
      `---\n` +
      `Pesan ini dikirim melalui form kontak di portofolio Anda.`
    )

    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`

    setSent(true)
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <section id="contact" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Hubungi Saya" note={`${data.location} · ${data.timezone}`} />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          <div className="flex flex-col gap-8">
            <p className="reveal max-w-md text-xl leading-relaxed text-pretty text-ink sm:text-2xl sm:leading-relaxed">
              Terbuka untuk kesempatan kerja, proyek freelance, dan diskusi teknis.
            </p>

            <ul className="reveal glass float divide-y divide-ink/10 rounded-3xl p-2">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-white/55"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-white/60 text-ink-soft transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-xs text-ink-mute">{c.label}</span>
                      <span className="block truncate text-[15px] text-ink">{c.value}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-ink-mute transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="reveal glass float flex flex-col self-start rounded-3xl p-6 sm:p-8">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-mono text-xs text-ink-mute">
                Nama
              </label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={fieldClass}
                placeholder="Nama lengkap"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block font-mono text-xs text-ink-mute">
                Pesan
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${fieldClass} resize-none`}
                placeholder="Ceritakan tentang proyek atau kebutuhan Anda..."
              />
            </div>

            <div role="status" aria-live="polite">
              {sent && (
                <p className="mt-5 rounded-2xl border border-signal/25 bg-signal/10 px-4 py-3 text-sm text-[#0f5f34]">
                  Pesan sudah terisi di aplikasi email Anda. Tinggal tekan Kirim.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[21rem] font-mono text-[11px] leading-relaxed text-ink-mute">
                Form ini membuka aplikasi email Anda.
              </p>
              <button type="submit" className="btn btn-ink">
                <Mail />
                Kirim via Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
