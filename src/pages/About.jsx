import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HeartHandshake, ShieldCheck, Sparkles, Compass, Globe, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { teamMembers } from '../data/team'

export function About() {
  const { t, pick } = useLanguage()
  usePageMeta(t.about.metaTitle, t.about.metaDesc)

  const valueIcons = [Sparkles, HeartHandshake, ShieldCheck, Compass]

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.about.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h2 className="font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.about.storyTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#5C5C56]">{t.about.storyP1}</p>
            <p className="text-base leading-relaxed text-[#5C5C56]">{t.about.storyP2}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-[#202020]/10 aspect-[4/3] bg-[#F2EFE6]"
          >
            <img
              src="/images/destinations/porto-novo.jpg"
              alt="Grande Mosquée de Porto-Novo — Bénin Horizon Voyages"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-[#202020]/8">
            <span className="inline-block rounded-full bg-[#e6f2ec] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#087443]">
              01
            </span>
            <h2 className="mt-4 font-serif text-2xl font-bold text-[#202020]">
              {t.about.missionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
              {t.about.missionText}
            </p>
          </div>
          <div className="rounded-3xl bg-[#202020] p-8 text-white shadow-sm">
            <span className="inline-block rounded-full bg-[#F5C542]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              02
            </span>
            <h2 className="mt-4 font-serif text-2xl font-bold">
              {t.about.visionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {t.about.visionText}
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20">
          <h2 className="text-center font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
            {t.about.valuesTitle}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length]
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#202020]/6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f2ec] text-[#087443]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#202020]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5C56]">
                    {val.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-[#202020] sm:text-4xl">
              {t.about.teamTitle}
            </h2>
            <p className="mt-3 text-base text-[#5C5C56]">{t.about.teamSubtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#202020]/6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-40 overflow-hidden bg-[#087443]">
                  <img
                    src={member.coverImage}
                    alt={pick(member.role)}
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/70 via-[#202020]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5C542] font-serif text-xl font-bold text-[#202020] shadow-md ring-4 ring-white">
                    {member.initials}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 pt-4">
                  <h3 className="font-serif text-lg font-bold text-[#202020]">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#087443]">{pick(member.role)}</p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5C5C56]">{pick(member.bio)}</p>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-[#202020]/8 pt-3 text-[11px] font-medium text-[#5C5C56]">
                    <Globe className="h-3.5 w-3.5 text-[#087443]" />
                    <span>{member.languages.join(', ')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Local commitment */}
        <div className="mt-20 rounded-3xl bg-[#F2EFE6] p-8 sm:p-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold text-[#202020] sm:text-3xl">
              {t.about.commitmentTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C56] sm:text-base">
              {t.about.commitmentText}
            </p>
          </div>
          <Link
            to="/booking"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F5C542] px-6 py-3.5 text-sm font-bold text-[#202020] transition hover:bg-[#d9a922]"
          >
            <span>{t.common.bookNow}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
