import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Award } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function DestinationCard({ destination, index = 0 }) {
  const { pick, t } = useLanguage()
  const regionLabel = t.common.regions[destination.region] || destination.region
  const categoryLabel = t.common.categories[destination.category] || destination.category

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#202020]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#202020]/8"
    >
      <Link to={`/destinations/${destination.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[#F2EFE6]">
        <img
          src={destination.image}
          alt={pick(destination.name)}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            destination.slug === 'cotonou' ? 'object-top' : 'object-center'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/45 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#087443] shadow-sm backdrop-blur-sm">
            <MapPin className="h-3 w-3" />
            {regionLabel}
          </span>
          {destination.unesco && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5C542] px-2.5 py-1 text-[11px] font-bold text-[#202020] shadow-sm">
              <Award className="h-3 w-3" />
              UNESCO
            </span>
          )}
        </div>

        <span className="absolute bottom-3 left-3 rounded-full bg-[#202020]/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-[#202020] group-hover:text-[#087443] transition-colors">
          <Link to={`/destinations/${destination.slug}`}>{pick(destination.name)}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#5C5C56]">
          {pick(destination.shortDesc)}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#202020]/8 pt-4">
          <span className="text-xs font-medium text-[#5C5C56]">
            {destination.activities.length} {t.destinations.activitiesCount}
          </span>
          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] transition-all group-hover:gap-2.5"
          >
            <span>{t.common.seeDetails}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
