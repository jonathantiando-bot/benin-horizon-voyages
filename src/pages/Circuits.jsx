import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Clock, Users, Check, Minus, Calendar, ArrowRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { CircuitCard } from '../components/CircuitCard'
import { circuits } from '../data/circuits'

function ProgramModal({ circuit, onClose }) {
  const { t, pick } = useLanguage()

  useEffect(() => {
    if (!circuit) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [circuit, onClose])

  return (
    <AnimatePresence>
      {circuit && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-[#FAFAF5] shadow-2xl"
          >
            {/* Header image */}
            <div className="relative h-48 shrink-0 overflow-hidden bg-[#202020] sm:h-56">
              <img
                src={circuit.image}
                alt={pick(circuit.name)}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/85 via-[#202020]/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block rounded-full bg-[#F5C542] px-3 py-0.5 text-[11px] font-bold text-[#202020]">
                  {pick(circuit.themeLabel)}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
                  {pick(circuit.name)}
                </h2>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-white/90">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#F5C542]" />
                    {circuit.durationDays} {t.common.days}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#F5C542]" />
                    {pick(circuit.groupSize)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#F5C542]" />
                    {pick(circuit.bestSeason)}
                  </span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-7">
              <div>
                <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-[#202020]">
                  <MapPin className="h-4 w-4 text-[#D93636]" />
                  {t.circuits.citiesTitle}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pick(circuit.cities).map((city) => (
                    <span
                      key={city}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#202020] ring-1 ring-[#202020]/10"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#202020]">
                  {t.circuits.programTitle}
                </h3>
                <ol className="mt-4 space-y-3 border-l-2 border-[#087443]/25 pl-5">
                  {circuit.program.map((step) => (
                    <li key={step.day} className="relative rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#202020]/6">
                      <span className="absolute -left-[29px] top-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#087443] ring-4 ring-[#FAFAF5]" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#087443]">
                        {t.common.day} {step.day}
                      </span>
                      <h4 className="font-serif text-base font-bold text-[#202020]">
                        {pick(step.title)}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#5C5C56]">
                        {pick(step.desc)}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#e6f2ec]/70 p-5">
                  <h3 className="font-serif text-base font-bold text-[#087443]">
                    {t.circuits.includedTitle}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#202020]">
                    {pick(circuit.included).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-white p-5 ring-1 ring-[#202020]/10">
                  <h3 className="font-serif text-base font-bold text-[#202020]">
                    {t.circuits.excludedTitle}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#5C5C56]">
                    {pick(circuit.excluded).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#D93636]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#202020]/10 bg-white px-6 py-4 sm:flex-row">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-[#5C5C56]">
                  {t.circuits.indicativePrice}
                </span>
                <span className="font-serif text-2xl font-bold text-[#087443]">
                  {circuit.priceEur} €
                </span>
                <span className="ml-2 text-xs text-[#5C5C56]">
                  (~{circuit.priceFcfa.toLocaleString('fr-FR')} FCFA)
                </span>
              </div>
              <Link
                to={`/booking?circuit=${circuit.slug}`}
                onClick={onClose}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5C542] px-6 py-3 text-sm font-bold text-[#202020] transition hover:bg-[#d9a922] sm:w-auto"
              >
                <span>{t.circuits.bookThisCircuit}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Circuits() {
  const { t, pick } = useLanguage()
  usePageMeta(t.circuits.metaTitle, t.circuits.metaDesc)

  const [durationFilter, setDurationFilter] = useState('all')
  const [regionFilter, setRegionFilter] = useState('all')
  const [activeCircuit, setActiveCircuit] = useState(null)

  const filtered = useMemo(() => {
    return circuits.filter((c) => {
      if (regionFilter !== 'all' && !c.regions.includes(regionFilter)) return false
      if (durationFilter === 'short' && c.durationDays > 4) return false
      if (durationFilter === 'medium' && (c.durationDays < 5 || c.durationDays > 7)) return false
      if (durationFilter === 'long' && c.durationDays < 8) return false
      return true
    })
  }, [durationFilter, regionFilter])

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.circuits.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.circuits.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.circuits.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#202020]/8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5C5C56] mr-1">
              {t.circuits.durationLabel} :
            </span>
            {[
              { id: 'all', label: t.circuits.allDurations },
              { id: 'short', label: t.circuits.shortDuration },
              { id: 'medium', label: t.circuits.mediumDuration },
              { id: 'long', label: t.circuits.longDuration },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDurationFilter(opt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  durationFilter === opt.id
                    ? 'bg-[#087443] text-white'
                    : 'bg-[#FAFAF5] text-[#202020] hover:bg-[#e6f2ec]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5C5C56] mr-1">
              {t.circuits.regionLabel} :
            </span>
            {['all', 'Sud', 'Centre', 'Nord'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  regionFilter === r
                    ? 'bg-[#F5C542] text-[#202020]'
                    : 'bg-[#FAFAF5] text-[#202020] hover:bg-[#F2EFE6]'
                }`}
              >
                {r === 'all' ? t.common.all : t.common.regions[r]}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-[#202020]/8">
            <p className="font-serif text-xl font-bold text-[#202020]">{t.circuits.emptyTitle}</p>
            <button
              type="button"
              onClick={() => {
                setDurationFilter('all')
                setRegionFilter('all')
              }}
              className="mt-4 rounded-full bg-[#087443] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, idx) => (
              <CircuitCard
                key={c.slug}
                circuit={c}
                index={idx}
                onOpenProgram={setActiveCircuit}
              />
            ))}
          </div>
        )}

        <p className="mt-10 text-center text-sm text-[#5C5C56]">
          {t.circuits.customizeNote}{' '}
          <Link to="/booking" className="font-semibold text-[#087443] underline underline-offset-4">
            {t.common.requestInfo}
          </Link>
        </p>
      </section>

      <ProgramModal circuit={activeCircuit} onClose={() => setActiveCircuit(null)} />
    </div>
  )
}
