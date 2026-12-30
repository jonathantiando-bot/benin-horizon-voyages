import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Users, MapPin, ArrowRight, FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function CircuitCard({ circuit, onOpenProgram, index = 0 }) {
  const { pick, t } = useLanguage()

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#202020]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#202020]/8"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EFE6]">
        <img
          src={circuit.image}
          alt={pick(circuit.name)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/55 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#087443] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
            {pick(circuit.themeLabel)}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-[#F5C542]" />
            {circuit.durationDays} {circuit.durationDays > 1 ? t.common.days : t.common.day}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <Users className="h-3.5 w-3.5 text-[#F5C542]" />
            {pick(circuit.groupSize)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-[#202020] group-hover:text-[#087443] transition-colors">
          {pick(circuit.name)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5C5C56]">
          {pick(circuit.shortDesc)}
        </p>

        <div className="mt-4 flex items-start gap-1.5 text-xs text-[#5C5C56]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D93636]" />
          <span className="line-clamp-2">{pick(circuit.cities).join(' • ')}</span>
        </div>

        <div className="mt-5 border-t border-[#202020]/8 pt-4 flex items-end justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#5C5C56]">
              {t.common.from}
            </span>
            <span className="font-serif text-xl font-bold text-[#087443]">
              {circuit.priceEur} €
            </span>
            <span className="ml-1.5 text-xs text-[#5C5C56]">
              (~{circuit.priceFcfa.toLocaleString('fr-FR')} FCFA)
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {onOpenProgram && (
            <button
              type="button"
              onClick={() => onOpenProgram(circuit)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#087443]/30 px-4 py-2.5 text-xs font-semibold text-[#087443] transition hover:bg-[#087443]/8 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t.common.seeProgram}</span>
            </button>
          )}
          <Link
            to={`/booking?circuit=${circuit.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F5C542] px-4 py-2.5 text-xs font-bold text-[#202020] transition hover:bg-[#d9a922]"
          >
            <span>{t.common.bookNow}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
