import { motion } from 'framer-motion'
import { ShieldCheck, Award, MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { BookingForm } from '../components/BookingForm'

export function Booking() {
  const { t } = useLanguage()
  usePageMeta(t.booking.metaTitle, t.booking.metaDesc)

  const icons = [ShieldCheck, Award, MessageCircle]

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
              {t.booking.eyebrow}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
              {t.booking.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              {t.booking.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <BookingForm />

        <div className="mt-16">
          <h2 className="font-serif text-2xl font-bold text-[#202020]">
            {t.booking.guaranteesTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.booking.guarantees.map((item, idx) => {
              const Icon = icons[idx % icons.length]
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f2ec] text-[#087443]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#202020]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5C56]">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
