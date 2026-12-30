import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { AGENCY_CONTACT } from './data/translations'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { Home } from './pages/Home'
import { Destinations } from './pages/Destinations'
import { DestinationDetails } from './pages/DestinationDetails'
import { Circuits } from './pages/Circuits'
import { Activities } from './pages/Activities'
import { Booking } from './pages/Booking'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { FAQ } from './pages/FAQ'

function AppLayout() {
  const { lang } = useLanguage()
  const waMsg = encodeURIComponent(
    lang === 'fr'
      ? 'Bonjour Bénin Horizon Voyages, je souhaite des informations pour un voyage au Bénin.'
      : 'Hello Bénin Horizon Voyages, I would like information about traveling to Benin.'
  )

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF5] text-[#202020]">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetails />} />
          <Route path="/circuits" element={<Circuits />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />

      {/* Subtle floating WhatsApp shortcut */}
      <a
        href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${waMsg}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#087443] text-white shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#065733] sm:bottom-5 sm:left-5 sm:right-auto"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </LanguageProvider>
  )
}
