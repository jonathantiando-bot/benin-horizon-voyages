import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  MapPin,
  ArrowLeft,
  Calendar,
  Award,
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Compass,
  Car,
  Ticket,
  Info,
  Expand,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { InteractiveMap } from '../components/Map'
import { LightboxModal } from '../components/LightboxModal'
import { CircuitCard } from '../components/CircuitCard'
import { destinations } from '../data/destinations'
import { circuits } from '../data/circuits'
import { AGENCY_CONTACT } from '../data/translations'

export function DestinationDetails() {
  const { slug } = useParams()
  const { lang, t, pick } = useLanguage()
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const destination = useMemo(() => destinations.find((d) => d.slug === slug), [slug])

  usePageMeta(
    destination ? `${pick(destination.name)} — Bénin Horizon Voyages` : t.destinationDetails.notFoundTitle,
    destination ? pick(destination.shortDesc) : ''
  )

  const relatedCircuits = useMemo(() => {
    if (!destination) return []
    return circuits.filter((c) => (destination.relatedCircuitIds || []).includes(c.slug))
  }, [destination])

  if (!destination) {
    return (
      <div className="pt-32 pb-24 text-center px-4">
        <h1 className="font-serif text-3xl font-bold text-[#202020]">
          {t.destinationDetails.notFoundTitle}
        </h1>
        <p className="mt-2 text-sm text-[#5C5C56]">{t.destinationDetails.notFoundDesc}</p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#087443] px-6 py-3 text-sm font-semibold text-white hover:bg-[#065733]"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.common.backTo} {t.nav.destinations}
        </Link>
      </div>
    )
  }

  const gallery = destination.gallery || [{ src: destination.image, caption: destination.name }]
  const waMsg = encodeURIComponent(
    lang === 'fr'
      ? `Bonjour Bénin Horizon Voyages, je souhaite organiser une visite à ${pick(destination.name)}.`
      : `Hello Bénin Horizon Voyages, I would like to arrange a visit to ${pick(destination.name)}.`
  )

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      {/* Hero */}
      <section className="relative h-[52vh] min-h-[360px] max-h-[540px] w-full overflow-hidden bg-[#202020]">
        <img
          src={destination.image}
          alt={pick(destination.name)}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/85 via-[#202020]/30 to-[#202020]/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <Link
            to="/destinations"
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.common.backTo} {t.nav.destinations}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#087443] px-3 py-1 text-xs font-semibold text-white">
              <MapPin className="h-3.5 w-3.5" />
              {t.common.regions[destination.region]}
            </span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {t.common.categories[destination.category]}
            </span>
            {destination.unesco && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5C542] px-3 py-1 text-xs font-bold text-[#202020]">
                <Award className="h-3.5 w-3.5" />
                {t.common.unesco}
              </span>
            )}
          </div>
          <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
            {pick(destination.name)}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-white/90 sm:text-lg">
            {pick(destination.shortDesc)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.65fr_1fr] lg:items-start">
          <div className="space-y-12">
            {/* Advisory notice if present (e.g. Pendjari) */}
            {destination.advisory && (
              <div className="flex gap-3.5 rounded-2xl border border-[#D93636]/25 bg-[#D93636]/6 p-5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D93636]" />
                <div>
                  <h2 className="font-sans text-sm font-bold text-[#D93636]">
                    {t.destinationDetails.advisoryTitle}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#202020]/85">
                    {pick(destination.advisory)}
                  </p>
                </div>
              </div>
            )}

            {/* Overview */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#202020]">
                {t.destinationDetails.overviewTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C5C56]">
                {pick(destination.overview)}
              </p>
            </div>

            {/* History */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-[#202020]">
                {t.destinationDetails.historyTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
                {pick(destination.history)}
              </p>
            </div>

            {/* Gallery */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#202020]">
                {t.destinationDetails.galleryTitle}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {gallery.map((item, idx) => (
                  <button
                    key={item.src + idx}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`group relative overflow-hidden rounded-2xl bg-[#F2EFE6] text-left cursor-pointer ${
                      idx === 0 && gallery.length === 3 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={pick(item.caption)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm opacity-0 transition group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white">
                      {pick(item.caption)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#202020]">
                {t.destinationDetails.activitiesTitle}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pick(destination.activities).map((act) => (
                  <div
                    key={act}
                    className="flex items-start gap-2.5 rounded-xl bg-white p-4 shadow-sm ring-1 ring-[#202020]/6"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                    <span className="text-sm text-[#202020]">{act}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location map */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#202020]">
                {t.destinationDetails.locationTitle}
              </h2>
              <div className="mt-4">
                <InteractiveMap
                  markers={[{ ...destination, active: true }]}
                  center={destination.coords}
                  zoom={10}
                  height="380px"
                  fitToMarkers={false}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#087443] p-6 text-white shadow-lg sm:p-7">
              <h2 className="font-serif text-2xl font-bold">
                {t.destinationDetails.bookingCardTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {t.destinationDetails.bookingCardDesc}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to={`/booking?destination=${destination.slug}`}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#F5C542] px-5 py-3 text-sm font-bold text-[#202020] transition hover:bg-[#d9a922]"
                >
                  {t.common.bookNow}
                </Link>
                <a
                  href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMsg}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.common.whatsappContact}</span>
                </a>
              </div>
            </div>

            {/* Best time */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6">
              <div className="flex items-center gap-2 text-[#087443]">
                <Calendar className="h-5 w-5" />
                <h3 className="font-serif text-lg font-bold text-[#202020]">
                  {t.destinationDetails.bestTimeTitle}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5C56]">
                {pick(destination.bestTime)}
              </p>
            </div>

            {/* Practical info */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#202020]">
                {t.destinationDetails.practicalTitle}
              </h3>
              <div className="flex items-start gap-2.5 text-sm">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                <div>
                  <span className="block text-xs font-semibold text-[#5C5C56]">
                    {t.destinationDetails.distanceLabel}
                  </span>
                  <span className="text-[#202020]">{pick(destination.practical.distance)}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                <div>
                  <span className="block text-xs font-semibold text-[#5C5C56]">
                    {t.destinationDetails.accessLabel}
                  </span>
                  <span className="text-[#202020]">{pick(destination.practical.access)}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm">
                <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                <div>
                  <span className="block text-xs font-semibold text-[#5C5C56]">
                    {t.destinationDetails.guideLabel}
                  </span>
                  <span className="text-[#202020]">{pick(destination.practical.fees)}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087443]" />
                <div>
                  <span className="block text-xs font-semibold text-[#5C5C56]">
                    {t.destinationDetails.tipsLabel}
                  </span>
                  <span className="text-[#202020]">{pick(destination.practical.tips)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related circuits */}
        {relatedCircuits.length > 0 && (
          <div className="mt-16 border-t border-[#202020]/10 pt-14">
            <h2 className="font-serif text-3xl font-bold text-[#202020]">
              {t.destinationDetails.relatedCircuitsTitle}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedCircuits.map((c, idx) => (
                <CircuitCard key={c.slug} circuit={c} index={idx} />
              ))}
            </div>
          </div>
        )}
      </section>

      <LightboxModal
        images={gallery}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  )
}
