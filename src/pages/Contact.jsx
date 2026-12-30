import { useState, useMemo } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, Instagram, Facebook, Youtube } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { InteractiveMap } from '../components/Map'
import { AGENCY_CONTACT } from '../data/translations'

export function Contact() {
  const { lang, t } = useLanguage()
  usePageMeta(t.contact.metaTitle, t.contact.metaDesc)

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const agencyMarkers = useMemo(
    () => [
      {
        coords: AGENCY_CONTACT.coords,
        name: { fr: 'Bénin Horizon Voyages', en: 'Bénin Horizon Voyages' },
        shortDesc: {
          fr: 'Quartier Haie Vive, Cotonou — Accueil sur rendez-vous',
          en: 'Haie Vive District, Cotonou — Open Mon–Sat',
        },
        accent: '#087443',
        active: true,
      },
    ],
    []
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setError(
        lang === 'fr'
          ? 'Veuillez renseigner votre nom, une adresse e-mail valide et votre message.'
          : 'Please fill in your name, a valid email address and your message.'
      )
      return
    }
    setError('')
    setSent(true)
  }

  const waMessage = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Bénin Horizon Voyages, je souhaite échanger avec un conseiller.'
      : 'Hello Bénin Horizon Voyages, I would like to speak with an advisor.'
  )

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.contact.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/8 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#202020]">
              {t.contact.formTitle}
            </h2>

            {sent ? (
              <div className="mt-6 rounded-2xl bg-[#e6f2ec] p-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#087443]" />
                <h3 className="mt-3 font-serif text-xl font-bold text-[#202020]">
                  {t.contact.sentTitle}
                </h3>
                <p className="mt-2 text-sm text-[#5C5C56]">{t.contact.sentDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', subject: '', message: '' })
                  }}
                  className="mt-5 rounded-full bg-[#087443] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065733] cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-[#202020]">
                      {t.contact.name} *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#087443]/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-[#202020]">
                      {t.contact.email} *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#087443]/30"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-subject" className="mb-1.5 block text-sm font-semibold text-[#202020]">
                    {t.contact.subject}
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#087443]/30"
                  />
                </div>
                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-sm font-semibold text-[#202020]">
                    {t.contact.message} *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#087443]/30"
                  />
                </div>
                {error && <p className="text-xs font-medium text-[#D93636]">{error}</p>}
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F5C542] px-6 py-3.5 text-sm font-bold text-[#202020] transition hover:bg-[#d9a922] cursor-pointer"
                >
                  {t.contact.send}
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/8 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-[#202020]">
                {t.contact.infoTitle}
              </h2>
              <div className="flex items-start gap-3 text-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C5C56]">
                    {t.contact.addressLabel}
                  </span>
                  <span className="font-medium text-[#202020]">{t.contact.addressValue}</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C5C56]">
                    {t.contact.phoneLabel}
                  </span>
                  <a href={`tel:${AGENCY_CONTACT.phoneRaw}`} className="font-medium text-[#202020] hover:text-[#087443]">
                    {AGENCY_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C5C56]">
                    {t.contact.emailLabel}
                  </span>
                  <a href={`mailto:${AGENCY_CONTACT.email}`} className="font-medium text-[#202020] hover:text-[#087443] break-all">
                    {AGENCY_CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C5C56]">
                    {t.contact.hoursLabel}
                  </span>
                  <span className="font-medium text-[#202020]">{t.contact.hoursValue}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#202020]/8">
                <a
                  href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#087443] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#065733]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.common.whatsappContact}</span>
                </a>
                <div className="flex items-center gap-2">
                  <a href={AGENCY_CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE6] text-[#202020] hover:bg-[#087443] hover:text-white transition">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href={AGENCY_CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE6] text-[#202020] hover:bg-[#087443] hover:text-white transition">
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a href={AGENCY_CONTACT.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE6] text-[#202020] hover:bg-[#087443] hover:text-white transition">
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-serif text-lg font-bold text-[#202020]">
                {t.contact.mapTitle}
              </h3>
              <InteractiveMap
                markers={agencyMarkers}
                center={AGENCY_CONTACT.coords}
                zoom={14}
                height="290px"
                fitToMarkers={false}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
