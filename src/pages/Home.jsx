import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Play,
  Pause,
  Star,
  CheckCircle2,
  MapPin,
  MessageCircle,
  X,
  Film,
  Sparkles,
  Award,
  Landmark,
  FileCheck2,
  UtensilsCrossed,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { SearchBar } from '../components/SearchBar'
import { DestinationCard } from '../components/DestinationCard'
import { CircuitCard } from '../components/CircuitCard'
import { InteractiveMap } from '../components/Map'
import { destinations } from '../data/destinations'
import { circuits } from '../data/circuits'
import { activities } from '../data/activities'
import { testimonials } from '../data/testimonials'
import { AGENCY_CONTACT } from '../data/translations'

export function Home() {
  const { lang, t, pick } = useLanguage()
  usePageMeta(t.home.metaTitle, t.home.metaDesc)

  const videoRef = useRef(null)
  const [videoPlaying, setVideoPlaying] = useState(true)
  const [filmOpen, setFilmOpen] = useState(false)

  const popularDestinations = destinations.slice(0, 6)
  const recommendedCircuits = circuits.slice(0, 3)
  const featuredActivities = activities.slice(0, 6)

  const highlightIcons = [Landmark, Award, FileCheck2, UtensilsCrossed]

  const toggleHeroVideo = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setVideoPlaying(true)
    } else {
      v.pause()
      setVideoPlaying(false)
    }
  }

  const waMsg = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Bénin Horizon Voyages, je souhaite préparer mon séjour au Bénin.'
      : 'Hello Bénin Horizon Voyages, I would like to plan my trip to Benin.'
  )

  return (
    <div className="bg-[#FAFAF5]">
      {/* HERO */}
      <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#202020] pt-20">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero/benin-hero.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/benin-hero-reel.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#202020]/60 via-[#202020]/45 to-[#202020]/80" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C542] backdrop-blur-md ring-1 ring-white/20">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.heroEyebrow}
            </span>
            <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-xl">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5C542] px-6 py-3.5 text-sm font-bold text-[#202020] shadow-lg transition hover:bg-[#d9a922]"
              >
                <span>{t.home.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/circuits"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md ring-1 ring-white/30 transition hover:bg-white/25"
              >
                <span>{t.home.heroSecondaryCta}</span>
              </Link>
            </div>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 max-w-5xl"
          >
            <SearchBar variant="hero" />
          </motion.div>
        </div>

        {/* Video pause/play button */}
        <button
          type="button"
          onClick={toggleHeroVideo}
          aria-label={videoPlaying ? t.home.pauseVideo : t.home.playVideo}
          className="absolute right-4 top-24 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm ring-1 ring-white/25 transition hover:bg-black/70 cursor-pointer sm:bottom-5 sm:right-5 sm:top-auto"
        >
          {videoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </button>
      </section>

      {/* STATS BAR */}
      <section className="relative z-20 -mt-1 bg-[#087443] text-white">
        <div className="benin-flag-bar w-full" />
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.home.stats.map((st) => (
            <div key={st.label} className="text-center">
              <div className="font-serif text-3xl font-bold text-[#F5C542] sm:text-4xl">
                {st.value}
              </div>
              <div className="mt-1 text-xs font-medium text-white/85 sm:text-sm">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087443]">
              {t.home.popularEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.home.popularTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
              {t.home.popularDesc}
            </p>
          </div>
          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#087443] hover:gap-2.5 transition-all"
          >
            <span>{t.common.exploreAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularDestinations.map((dest, idx) => (
            <DestinationCard key={dest.slug} destination={dest} index={idx} />
          ))}
        </div>
      </section>

      {/* DISCOVER BENIN + INTERACTIVE MAP */}
      <section className="bg-[#F2EFE6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D93636]">
                  {t.home.discoverEyebrow}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
                  {t.home.discoverTitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
                  {t.home.discoverLead}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.home.discoverHighlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length]
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#202020]/6"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 font-serif text-base font-bold text-[#202020]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C5C56]">
                        {item.text}
                      </p>
                    </div>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => setFilmOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#202020] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#087443] cursor-pointer"
              >
                <Film className="h-4 w-4 text-[#F5C542]" />
                <span>{t.home.watchFilm}</span>
              </button>
            </div>

            <div>
              <InteractiveMap markers={destinations} height="500px" />
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-[#5C5C56]">
                <MapPin className="h-3.5 w-3.5 text-[#087443]" />
                {t.home.mapHint}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RECOMMENDED CIRCUITS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087443]">
              {t.home.circuitsEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.home.circuitsTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
              {t.home.circuitsDesc}
            </p>
          </div>
          <Link
            to="/circuits"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#087443] hover:gap-2.5 transition-all"
          >
            <span>{t.common.exploreAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {recommendedCircuits.map((c, idx) => (
            <CircuitCard key={c.slug} circuit={c} index={idx} />
          ))}
        </div>
      </section>

      {/* TOURIST EXPERIENCES */}
      <section className="bg-white py-16 lg:py-24 border-y border-[#202020]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D93636]">
                {t.home.activitiesEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
                {t.home.activitiesTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
                {t.home.activitiesDesc}
              </p>
            </div>
            <Link
              to="/activities"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#087443] hover:gap-2.5 transition-all"
            >
              <span>{t.common.exploreAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredActivities.map((act) => (
              <Link
                key={act.id}
                to={`/booking?activity=${act.id}`}
                className="group relative flex h-64 items-end overflow-hidden rounded-2xl bg-[#202020] p-5 shadow-sm"
              >
                <img
                  src={act.image}
                  alt={pick(act.title)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/85 via-[#202020]/30 to-transparent" />
                <div className="relative z-10 text-white">
                  <span className="inline-block rounded-full bg-[#F5C542] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#202020]">
                    {pick(act.themeLabel)}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold">{pick(act.title)}</h3>
                  <p className="mt-1 text-xs text-white/80 line-clamp-2">{pick(act.description)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT AGENCY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-3xl bg-[#F2EFE6] shadow-xl aspect-[4/3]">
            <img
              src="/images/activities/vodun-culture.jpg"
              alt="Culture et patrimoine du Bénin — Bénin Horizon Voyages"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087443]">
              {t.home.aboutEyebrow}
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.home.aboutTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5C56] sm:text-base">
              {t.home.aboutText}
            </p>
            <ul className="space-y-2.5">
              {t.home.aboutValues.map((val) => (
                <li key={val} className="flex items-center gap-2.5 text-sm font-medium text-[#202020]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#087443]" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#087443] px-6 py-3 text-sm font-semibold text-[#087443] transition hover:bg-[#087443] hover:text-white"
            >
              <span>{t.home.aboutCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F2EFE6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#087443]">
              {t.home.testimonialsEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.home.testimonialsTitle}
            </h2>
            <p className="mt-3 text-sm text-[#5C5C56] sm:text-base">
              {t.home.testimonialsDesc}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6"
              >
                <div className="flex gap-1 text-[#F5C542]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#202020]/85 italic">
                  « {pick(rev.quote)} »
                </p>
                <div className="mt-5 border-t border-[#202020]/8 pt-4">
                  <div className="font-serif text-base font-bold text-[#202020]">{rev.name}</div>
                  <div className="text-xs text-[#5C5C56]">{pick(rev.origin)}</div>
                  <div className="mt-1 text-[11px] font-semibold text-[#087443]">
                    {pick(rev.tripType)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="overflow-hidden rounded-3xl bg-[#087443] px-6 py-14 text-center text-white shadow-xl sm:px-12">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-bold sm:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            {t.home.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5C542] px-7 py-3.5 text-sm font-bold text-[#202020] shadow-md transition hover:bg-[#d9a922]"
            >
              <span>{t.common.bookNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMsg}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.common.whatsappContact}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Video modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFilmOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setFilmOpen(false)}
              aria-label={t.common.close}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            >
              <video
                src="/videos/benin-hero-reel.mp4"
                poster="/images/hero/benin-hero.jpg"
                controls
                autoPlay
                className="aspect-video w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
