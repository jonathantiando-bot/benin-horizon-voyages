import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function BrandLogo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#087443] shadow-sm ring-1 ring-white/15">
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M6 27L14 14L21 23L27 16L34 27H6Z" fill="#F5C542" />
          <circle cx="29" cy="11" r="3.4" fill="#D93636" />
          <rect x="6" y="30" width="28" height="2.6" rx="1.3" fill="#FAFAF5" />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`block font-serif text-lg font-bold tracking-tight transition-colors ${
            light ? 'text-white' : 'text-[#202020]'
          }`}
        >
          Bénin Horizon
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
            light ? 'text-[#F5C542]' : 'text-[#087443]'
          }`}
        >
          Voyages
        </span>
      </div>
    </div>
  )
}

export function Header() {
  const { lang, toggleLang, t } = useLanguage()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled && !mobileOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/destinations', label: t.nav.destinations },
    { to: '/circuits', label: t.nav.circuits },
    { to: '/activities', label: t.nav.activities },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
    { to: '/faq', label: t.nav.faq },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#202020]/65 to-transparent'
          : 'bg-[#FAFAF5]/95 shadow-sm backdrop-blur-md border-b border-[#202020]/8'
      }`}
    >
      {!isTransparent && <div className="benin-flag-bar w-full" />}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Bénin Horizon Voyages">
          <BrandLogo light={isTransparent} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isTransparent
                    ? isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                    : isActive
                      ? 'bg-[#087443]/10 text-[#087443] font-semibold'
                      : 'text-[#202020]/80 hover:bg-[#087443]/6 hover:text-[#087443]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
              isTransparent
                ? 'border border-white/30 text-white hover:bg-white/15'
                : 'border border-[#202020]/15 text-[#202020] hover:border-[#087443] hover:text-[#087443]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'FR / EN' : 'EN / FR'}</span>
          </button>

          <Link
            to="/booking"
            className="inline-flex items-center justify-center rounded-full bg-[#F5C542] px-5 py-2.5 text-sm font-bold text-[#202020] shadow-sm transition-all hover:bg-[#d9a922] hover:shadow-md active:scale-[0.98]"
          >
            {t.nav.book}
          </Link>
        </div>

        {/* Mobile buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase cursor-pointer ${
              isTransparent
                ? 'border border-white/35 text-white'
                : 'border border-[#202020]/15 text-[#202020]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-colors ${
              isTransparent
                ? 'bg-white/15 text-white hover:bg-white/25'
                : 'bg-[#087443]/10 text-[#087443] hover:bg-[#087443]/20'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-b border-[#202020]/10 bg-[#FAFAF5] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-6 pt-3">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#087443]/10 text-[#087443] font-semibold'
                        : 'text-[#202020] hover:bg-[#F2EFE6]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/booking"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-[#F5C542] px-5 py-3 text-base font-bold text-[#202020] shadow-sm hover:bg-[#d9a922]"
              >
                {t.nav.book}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
