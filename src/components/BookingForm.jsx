import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, MessageCircle, Calendar, Users, Sparkles, AlertCircle, RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AGENCY_CONTACT } from '../data/translations'
import { destinations } from '../data/destinations'
import { circuits } from '../data/circuits'
import { activities } from '../data/activities'

export function BookingForm() {
  const { lang, t, pick } = useLanguage()
  const [searchParams] = useSearchParams()

  const preselected = useMemo(() => {
    const c = searchParams.get('circuit')
    if (c && circuits.some((x) => x.slug === c)) return `circuit:${c}`
    const d = searchParams.get('destination')
    if (d && destinations.some((x) => x.slug === d)) return `destination:${d}`
    const a = searchParams.get('activity')
    if (a && activities.some((x) => x.id === a)) return `activity:${a}`
    return ''
  }, [searchParams])

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    selection: preselected,
    departureDate: '',
    returnDate: '',
    travelers: 2,
    tripType: 'couple',
    notes: '',
  })

  useEffect(() => {
    if (preselected) {
      setForm((prev) => ({ ...prev, selection: preselected }))
    }
  }, [preselected])

  const [errors, setErrors] = useState({})
  const [submittedRef, setSubmittedRef] = useState(null)

  const selectedMeta = useMemo(() => {
    if (!form.selection) return null
    if (form.selection === 'custom') {
      return { label: t.booking.form.customOption, circuit: null }
    }
    const [kind, key] = form.selection.split(':')
    if (kind === 'circuit') {
      const item = circuits.find((c) => c.slug === key)
      return item ? { label: pick(item.name), circuit: item } : null
    }
    if (kind === 'destination') {
      const item = destinations.find((d) => d.slug === key)
      return item ? { label: pick(item.name), circuit: null } : null
    }
    if (kind === 'activity') {
      const item = activities.find((a) => a.id === key)
      return item ? { label: pick(item.title), circuit: null } : null
    }
    return null
  }, [form.selection, lang])

  const nights = useMemo(() => {
    if (!form.departureDate || !form.returnDate) return 0
    const d1 = new Date(form.departureDate)
    const d2 = new Date(form.returnDate)
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }, [form.departureDate, form.returnDate])

  const estimateEur = selectedMeta?.circuit
    ? selectedMeta.circuit.priceEur * Math.max(1, Number(form.travelers) || 1)
    : null

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = t.booking.validation.fullName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t.booking.validation.email
    if (form.phone.replace(/[^\d]/g, '').length < 8) e.phone = t.booking.validation.phone
    if (!form.selection) e.selection = t.booking.validation.selection
    if (!form.departureDate) e.departureDate = t.booking.validation.departureDate
    if (!form.returnDate) e.returnDate = t.booking.validation.returnDate
    if (form.departureDate && form.returnDate && form.returnDate < form.departureDate) {
      e.returnDate = t.booking.validation.dateOrder
    }
    if (!form.travelers || Number(form.travelers) < 1) e.travelers = t.booking.validation.travelers
    return e
  }

  const buildWhatsappUrl = (refCode = '') => {
    const lines = [
      lang === 'fr' ? 'Bonjour Bénin Horizon Voyages,' : 'Hello Bénin Horizon Voyages,',
      refCode ? `${t.booking.confirmation.reference} : ${refCode}` : '',
      `${t.booking.form.fullName} : ${form.fullName || '-'}`,
      `${t.booking.summary.selected} : ${selectedMeta?.label || '-'}`,
      `${t.booking.summary.dates} : ${form.departureDate || '-'} → ${form.returnDate || '-'}`,
      `${t.booking.summary.travelers} : ${form.travelers}`,
      `${t.booking.summary.tripType} : ${t.booking.form.tripTypes[form.tripType]}`,
      form.notes ? `${t.booking.form.notes} : ${form.notes}` : '',
    ].filter(Boolean)
    return `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    const ref = `BH-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`
    const payload = { ...form, ref, label: selectedMeta?.label || form.selection, createdAt: new Date().toISOString() }
    try {
      const existing = JSON.parse(localStorage.getItem('benin_horizon_bookings') || '[]')
      existing.unshift(payload)
      localStorage.setItem('benin_horizon_bookings', JSON.stringify(existing.slice(0, 20)))
    } catch {
      // ignore storage error
    }
    setSubmittedRef(ref)
  }

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-[#087443]/15 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f2ec] text-[#087443]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-5 font-serif text-3xl font-bold text-[#202020]">
          {t.booking.confirmation.title}
        </h2>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F2EFE6] px-4 py-1.5 text-sm font-semibold text-[#202020]">
          <span>{t.booking.confirmation.reference} :</span>
          <span className="text-[#087443]">{submittedRef}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#5C5C56]">
          {t.booking.confirmation.message}
        </p>

        <div className="mt-6 rounded-2xl bg-[#FAFAF5] p-5 text-left text-sm ring-1 ring-[#202020]/6 space-y-2">
          <div className="flex justify-between gap-4">
            <span className="text-[#5C5C56]">{t.booking.form.fullName}</span>
            <span className="font-semibold text-[#202020]">{form.fullName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#5C5C56]">{t.booking.summary.selected}</span>
            <span className="font-semibold text-[#087443] text-right">{selectedMeta?.label}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#5C5C56]">{t.booking.summary.dates}</span>
            <span className="font-semibold text-[#202020]">{form.departureDate} → {form.returnDate}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#5C5C56]">{t.booking.summary.travelers}</span>
            <span className="font-semibold text-[#202020]">{form.travelers}</span>
          </div>
          {estimateEur !== null && (
            <div className="flex justify-between gap-4 border-t border-[#202020]/8 pt-2">
              <span className="text-[#5C5C56]">{t.booking.summary.estimate}</span>
              <span className="font-serif text-lg font-bold text-[#087443]">~{estimateEur.toLocaleString('fr-FR')} €</span>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsappUrl(submittedRef)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#087443] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065733]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.booking.confirmation.whatsappCta}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null)
              setForm({
                fullName: '',
                email: '',
                phone: '',
                selection: '',
                departureDate: '',
                returnDate: '',
                travelers: 2,
                tripType: 'couple',
                notes: '',
              })
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#202020]/20 px-6 py-3 text-sm font-semibold text-[#202020] transition hover:bg-[#F2EFE6] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t.booking.confirmation.newRequest}</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-start">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/8 sm:p-8 space-y-5"
      >
        <p className="text-xs font-medium text-[#5C5C56]">{t.booking.form.requiredHint}</p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.fullName} *
            </label>
            <input
              id="fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder={t.booking.form.fullNamePlaceholder}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.fullName ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-[#D93636]">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.email} *
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder={t.booking.form.emailPlaceholder}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.email ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-[#D93636]">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.phone} *
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder={t.booking.form.phonePlaceholder}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.phone ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-xs text-[#D93636]">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="tripType" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.tripType}
            </label>
            <select
              id="tripType"
              value={form.tripType}
              onChange={(e) => update('tripType', e.target.value)}
              className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 cursor-pointer"
            >
              {Object.entries(t.booking.form.tripTypes).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="selection" className="mb-1.5 block text-sm font-semibold text-[#202020]">
            {t.booking.form.selection} *
          </label>
          <select
            id="selection"
            value={form.selection}
            onChange={(e) => update('selection', e.target.value)}
            className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 cursor-pointer ${
              errors.selection ? 'border-[#D93636]' : 'border-[#202020]/15'
            }`}
          >
            <option value="">{t.booking.form.selectionPlaceholder}</option>
            <option value="custom">{t.booking.form.customOption}</option>
            <optgroup label={t.booking.form.groupCircuits}>
              {circuits.map((c) => (
                <option key={c.slug} value={`circuit:${c.slug}`}>
                  {pick(c.name)} ({c.durationDays} {t.common.days} — {c.priceEur} €)
                </option>
              ))}
            </optgroup>
            <optgroup label={t.booking.form.groupDestinations}>
              {destinations.map((d) => (
                <option key={d.slug} value={`destination:${d.slug}`}>
                  {pick(d.name)} ({t.common.regions[d.region]})
                </option>
              ))}
            </optgroup>
            <optgroup label={t.booking.form.groupActivities}>
              {activities.map((a) => (
                <option key={a.id} value={`activity:${a.id}`}>
                  {pick(a.title)}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.selection && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#D93636]">
              <AlertCircle className="h-3.5 w-3.5" /> {errors.selection}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="departureDate" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.departureDate} *
            </label>
            <input
              id="departureDate"
              type="date"
              value={form.departureDate}
              onChange={(e) => update('departureDate', e.target.value)}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.departureDate ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.departureDate && (
              <p className="mt-1 text-xs text-[#D93636]">{errors.departureDate}</p>
            )}
          </div>

          <div>
            <label htmlFor="returnDate" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.returnDate} *
            </label>
            <input
              id="returnDate"
              type="date"
              value={form.returnDate}
              onChange={(e) => update('returnDate', e.target.value)}
              min={form.departureDate || undefined}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.returnDate ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.returnDate && (
              <p className="mt-1 text-xs text-[#D93636]">{errors.returnDate}</p>
            )}
          </div>

          <div>
            <label htmlFor="travelers" className="mb-1.5 block text-sm font-semibold text-[#202020]">
              {t.booking.form.travelers} *
            </label>
            <input
              id="travelers"
              type="number"
              min="1"
              max="50"
              value={form.travelers}
              onChange={(e) => update('travelers', e.target.value)}
              className={`w-full rounded-xl border bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30 ${
                errors.travelers ? 'border-[#D93636]' : 'border-[#202020]/15'
              }`}
            />
            {errors.travelers && (
              <p className="mt-1 text-xs text-[#D93636]">{errors.travelers}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold text-[#202020]">
            {t.booking.form.notes}
          </label>
          <textarea
            id="notes"
            rows={4}
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder={t.booking.form.notesPlaceholder}
            className="w-full rounded-xl border border-[#202020]/15 bg-[#FAFAF5] px-4 py-3 text-sm text-[#202020] focus:outline-none focus:ring-2 focus:ring-[#087443]/30"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#F5C542] px-6 py-4 text-sm font-bold text-[#202020] shadow-sm transition hover:bg-[#d9a922] hover:shadow-md cursor-pointer active:scale-[0.99]"
        >
          {t.booking.form.submit}
        </button>

        <p className="rounded-xl bg-[#F2EFE6] p-3.5 text-xs leading-relaxed text-[#5C5C56]">
          {t.booking.form.backendNotice}
        </p>
      </form>

      {/* Live summary */}
      <aside className="sticky top-28 space-y-5">
        <div className="rounded-3xl bg-[#087443] p-6 text-white shadow-lg sm:p-7">
          <div className="flex items-center gap-2 text-[#F5C542]">
            <Sparkles className="h-4 w-4" />
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em]">
              {t.booking.summary.title}
            </h3>
          </div>

          <div className="mt-5 space-y-4 text-sm">
            <div className="border-b border-white/15 pb-3">
              <span className="block text-xs text-white/70">{t.booking.summary.selected}</span>
              <span className="mt-0.5 block font-serif text-lg font-bold">
                {selectedMeta ? selectedMeta.label : t.booking.summary.notSelected}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Calendar className="h-4 w-4 text-[#F5C542]" />
                {t.booking.summary.dates}
              </span>
              <span className="font-semibold text-right">
                {form.departureDate && form.returnDate
                  ? `${form.departureDate} → ${form.returnDate}`
                  : '—'}
                {nights > 0 && (
                  <span className="block text-xs font-normal text-[#F5C542]">
                    ({nights} {t.booking.summary.nights})
                  </span>
                )}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Users className="h-4 w-4 text-[#F5C542]" />
                {t.booking.summary.travelers}
              </span>
              <span className="font-semibold">{form.travelers || 0}</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-white/75">{t.booking.summary.tripType}</span>
              <span className="font-semibold text-right">{t.booking.form.tripTypes[form.tripType]}</span>
            </div>

            {estimateEur !== null && (
              <div className="rounded-2xl bg-white/10 p-4">
                <span className="block text-xs text-white/75">{t.booking.summary.estimate}</span>
                <span className="mt-1 block font-serif text-3xl font-bold text-[#F5C542]">
                  {estimateEur.toLocaleString('fr-FR')} €
                </span>
                <span className="block text-xs text-white/70">
                  (~{(estimateEur * 656).toLocaleString('fr-FR')} FCFA)
                </span>
                <span className="mt-1.5 block text-[11px] text-white/65">
                  {t.booking.summary.estimateNote}
                </span>
              </div>
            )}
          </div>

          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#087443] transition hover:bg-[#FAFAF5]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.booking.summary.directWhatsapp}</span>
          </a>
        </div>
      </aside>
    </div>
  )
}
