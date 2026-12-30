import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, ChevronDown, MessageCircle, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { faqItems } from '../data/faq'
import { AGENCY_CONTACT } from '../data/translations'

export function FAQ() {
  const { lang, t, pick } = useLanguage()
  usePageMeta(t.faq.metaTitle, t.faq.metaDesc)

  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [openId, setOpenId] = useState('faq-1')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqItems.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false
      if (!q) return true
      return (
        pick(item.question).toLowerCase().includes(q) ||
        pick(item.answer).toLowerCase().includes(q)
      )
    })
  }, [query, activeCategory, lang])

  const waMessage = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Bénin Horizon Voyages, j’ai une question pour préparer mon séjour au Bénin.'
      : 'Hello Bénin Horizon Voyages, I have a question about planning my trip to Benin.'
  )

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.faq.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.faq.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.faq.subtitle}
          </p>

          <label className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full bg-white px-5 py-3 shadow-lg">
            <Search className="h-5 w-5 shrink-0 text-[#087443]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.faq.searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#202020] placeholder:text-[#5C5C56] focus:outline-none"
            />
          </label>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#087443] text-white shadow-sm'
                : 'bg-white text-[#202020] ring-1 ring-[#202020]/10 hover:bg-[#e6f2ec]'
            }`}
          >
            {t.faq.allCategories}
          </button>
          {Object.entries(t.faq.categories).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveCategory(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeCategory === key
                  ? 'bg-[#087443] text-white shadow-sm'
                  : 'bg-white text-[#202020] ring-1 ring-[#202020]/10 hover:bg-[#e6f2ec]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#5C5C56] ring-1 ring-[#202020]/8">
            {t.faq.empty}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#202020]/8"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#FAFAF5] cursor-pointer"
                  >
                    <div>
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#087443]">
                        {t.faq.categories[item.category]}
                      </span>
                      <span className="font-serif text-lg font-bold text-[#202020]">
                        {pick(item.question)}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#087443] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#202020]/6 px-6 py-5 text-sm leading-relaxed text-[#5C5C56]">
                          {pick(item.answer)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        )}

        <div className="mt-14 rounded-3xl bg-[#F2EFE6] p-8 text-center sm:p-10">
          <h2 className="font-serif text-2xl font-bold text-[#202020]">
            {t.faq.stillHaveQuestions}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#5C5C56]">
            {t.faq.stillHaveQuestionsDesc}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#087443] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065733]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.common.whatsappContact}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5C542] px-6 py-3 text-sm font-bold text-[#202020] transition hover:bg-[#d9a922]"
            >
              <span>{t.nav.contact}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
