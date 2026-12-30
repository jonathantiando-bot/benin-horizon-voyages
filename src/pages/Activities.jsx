import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, MapPin, ArrowRight, UtensilsCrossed } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { activities, activityThemes } from '../data/activities'

export function Activities() {
  const { t, pick } = useLanguage()
  usePageMeta(t.activities.metaTitle, t.activities.metaDesc)

  const [theme, setTheme] = useState('all')

  const filtered = useMemo(() => {
    if (theme === 'all') return activities
    return activities.filter((a) => a.theme === theme)
  }, [theme])

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.activities.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.activities.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.activities.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Theme filter pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTheme('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              theme === 'all'
                ? 'bg-[#087443] text-white shadow-sm'
                : 'bg-white text-[#202020] ring-1 ring-[#202020]/10 hover:bg-[#e6f2ec]'
            }`}
          >
            {t.common.allThemes}
          </button>
          {activityThemes.map((th) => (
            <button
              key={th.id}
              type="button"
              onClick={() => setTheme(th.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                theme === th.id
                  ? 'bg-[#087443] text-white shadow-sm'
                  : 'bg-white text-[#202020] ring-1 ring-[#202020]/10 hover:bg-[#e6f2ec]'
              }`}
            >
              {pick(th.label)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((act, idx) => (
            <motion.article
              key={act.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#202020]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EFE6]">
                <img
                  src={act.image}
                  alt={pick(act.title)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#087443] shadow-sm">
                  {pick(act.themeLabel)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-serif text-xl font-bold text-[#202020] group-hover:text-[#087443] transition-colors">
                  {pick(act.title)}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C5C56]">
                  {pick(act.description)}
                </p>

                <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#5C5C56]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#087443]" />
                    {pick(act.duration)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D93636]" />
                    {pick(act.location)}
                  </span>
                </div>

                <Link
                  to={`/booking?activity=${act.id}`}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F5C542] px-4 py-2.5 text-xs font-bold text-[#202020] transition hover:bg-[#d9a922]"
                >
                  <span>{t.activities.bookActivity}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Gastronomy highlight */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-[#202020] text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold text-[#F5C542]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Savourez le Bénin
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
                {t.activities.gastronomyBannerTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {t.activities.gastronomyBannerDesc}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Amiwo', 'Akassa', 'Igname pilée', 'Wagassi', 'Aloko', 'Atassi', 'Bissap', 'Sodabi'].map((dish) => (
                  <span
                    key={dish}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#F5C542] ring-1 ring-white/15"
                  >
                    {dish}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative min-h-[260px]">
              <img
                src="/images/activities/gastronomie.jpg"
                alt="Gastronomie béninoise"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
