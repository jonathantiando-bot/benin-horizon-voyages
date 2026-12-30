import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight, Instagram, Facebook, Youtube } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { AGENCY_CONTACT } from '../data/translations'

export function Footer() {
  const { lang, t } = useLanguage()
  const year = new Date().getFullYear()
  const waMessage = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Bénin Horizon Voyages, je souhaite organiser un voyage au Bénin.'
      : 'Hello Bénin Horizon Voyages, I would like to plan a trip to Benin.'
  )

  return (
    <footer className="bg-[#202020] text-[#FAFAF5]">
      <div className="benin-flag-bar w-full" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087443]">
                <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path d="M6 27L14 14L21 23L27 16L34 27H6Z" fill="#F5C542" />
                  <circle cx="29" cy="11" r="3.4" fill="#D93636" />
                  <rect x="6" y="30" width="28" height="2.6" rx="1.3" fill="#FAFAF5" />
                </svg>
              </div>
              <div className="leading-none">
                <span className="block font-serif text-lg font-bold text-white">Bénin Horizon</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5C542]">
                  Voyages
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/70">{t.footer.desc}</p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={AGENCY_CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-[#087443] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={AGENCY_CONTACT.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-[#087443] hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={AGENCY_CONTACT.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-[#087443] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#F5C542]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-[#F5C542] transition">{t.nav.home}</Link></li>
              <li><Link to="/destinations" className="hover:text-[#F5C542] transition">{t.nav.destinations}</Link></li>
              <li><Link to="/circuits" className="hover:text-[#F5C542] transition">{t.nav.circuits}</Link></li>
              <li><Link to="/activities" className="hover:text-[#F5C542] transition">{t.nav.activities}</Link></li>
              <li><Link to="/booking" className="hover:text-[#F5C542] transition">{t.nav.book}</Link></li>
              <li><Link to="/about" className="hover:text-[#F5C542] transition">{t.nav.about}</Link></li>
              <li><Link to="/contact" className="hover:text-[#F5C542] transition">{t.nav.contact}</Link></li>
              <li><Link to="/faq" className="hover:text-[#F5C542] transition">{t.nav.faq}</Link></li>
            </ul>
          </div>

          {/* Top destinations */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#F5C542]">
              {t.footer.topDestinations}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/destinations/ganvie" className="hover:text-[#F5C542] transition">Ganvié</Link></li>
              <li><Link to="/destinations/ouidah" className="hover:text-[#F5C542] transition">Ouidah</Link></li>
              <li><Link to="/destinations/abomey" className="hover:text-[#F5C542] transition">Abomey</Link></li>
              <li><Link to="/destinations/pendjari" className="hover:text-[#F5C542] transition">Parc de la Pendjari</Link></li>
              <li><Link to="/destinations/grand-popo" className="hover:text-[#F5C542] transition">Grand-Popo</Link></li>
              <li><Link to="/destinations/natitingou" className="hover:text-[#F5C542] transition">Natitingou & Tata Somba</Link></li>
              <li><Link to="/destinations/cotonou" className="hover:text-[#F5C542] transition">Cotonou</Link></li>
              <li><Link to="/destinations/porto-novo" className="hover:text-[#F5C542] transition">Porto-Novo</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#F5C542]">
              {t.footer.contactTitle}
            </h3>
            <p className="flex items-start gap-2.5 text-sm text-white/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
              <span>{t.contact.addressValue}</span>
            </p>
            <a
              href={`tel:${AGENCY_CONTACT.phoneRaw}`}
              className="flex items-center gap-2.5 text-sm text-white/75 hover:text-[#F5C542] transition"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#F5C542]" />
              <span>{AGENCY_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${AGENCY_CONTACT.email}`}
              className="flex items-center gap-2.5 text-sm text-white/75 hover:text-[#F5C542] transition break-all"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#F5C542]" />
              <span>{AGENCY_CONTACT.email}</span>
            </a>
            <div className="pt-2">
              <a
                href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#087443] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a8c52]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.footer.whatsappBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© {year} Bénin Horizon Voyages. {t.footer.rights}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  )
}
