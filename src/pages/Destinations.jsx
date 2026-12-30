import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, Map as MapIcon, RotateCcw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePageMeta } from '../components/ScrollToTop'
import { SearchBar } from '../components/SearchBar'
import { DestinationCard } from '../components/DestinationCard'
import { InteractiveMap } from '../components/Map'
import { destinations } from '../data/destinations'

export function Destinations() {
  const { lang, t, pick } = useLanguage()
  usePageMeta(t.destinations.metaTitle, t.destinations.metaDesc)

  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [region, setRegion] = useState(searchParams.get('region') || '')
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [view, setView] = useState('grid')

  const syncParams = (qVal, rVal, cVal) => {
    const p = new URLSearchParams()
    if (qVal.trim()) p.set('q', qVal.trim())
    if (rVal) p.set('region', rVal)
    if (cVal) p.set('category', cVal)
    setSearchParams(p, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return destinations.filter((d) => {
      if (region && d.region !== region) return false
      if (category && d.category !== category) return false
      if (!q) return true
      const hay = [
        pick(d.name),
        pick(d.shortDesc),
        d.region,
        d.category,
        ...(pick(d.highlights) || []),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [query, region, category, lang])

  const resetAll = () => {
    setQuery('')
    setRegion('')
    setCategory('')
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="pt-20 bg-[#FAFAF5]">
      <section className="bg-[#087443] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#F5C542]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C542]">
            {t.destinations.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {t.destinations.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {t.destinations.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="-mt-16 mb-8 relative z-20">
          <SearchBar
            variant="page"
            query={query}
            region={region}
            category={category}
            onQueryChange={(v) => {
              setQuery(v)
              syncParams(v, region, category)
            }}
            onRegionChange={(v) => {
              setRegion(v)
              syncParams(query, v, category)
            }}
            onCategoryChange={(v) => {
              setCategory(v)
              syncParams(query, region, v)
            }}
            onSubmit={({ q, region: r, category: c }) => syncParams(q, r, c)}
          />
        </div>

        {/* Region quick pills + View toggle */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#5C5C56]">
              {filtered.length} {t.common.resultsCount}
            </span>
            {['', 'Sud', 'Centre', 'Nord'].map((r) => (
              <button
                key={r || 'all'}
                type="button"
                onClick={() => {
                  setRegion(r)
                  syncParams(query, r, category)
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  region === r
                    ? 'bg-[#087443] text-white'
                    : 'bg-white text-[#202020] ring-1 ring-[#202020]/10 hover:bg-[#e6f2ec]'
                }`}
              >
                {r ? t.common.regions[r] : t.common.all}
              </button>
            ))}
            {(query || region || category) && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#D93636] hover:bg-[#D93636]/10 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.common.resetFilters}
              </button>
            )}
          </div>

          <div className="inline-flex self-start rounded-full bg-white p-1 shadow-sm ring-1 ring-[#202020]/10">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                view === 'grid' ? 'bg-[#087443] text-white' : 'text-[#202020] hover:bg-[#F2EFE6]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {t.destinations.viewGrid}
            </button>
            <button
              type="button"
              onClick={() => setView('map')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                view === 'map' ? 'bg-[#087443] text-white' : 'text-[#202020] hover:bg-[#F2EFE6]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              {t.destinations.viewMap}
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-[#202020]/8">
            <h2 className="font-serif text-2xl font-bold text-[#202020]">
              {t.destinations.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#5C5C56]">{t.destinations.emptyDesc}</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 rounded-full bg-[#087443] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#065733] cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : view === 'map' ? (
          <InteractiveMap markers={filtered} height="580px" />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dest, idx) => (
              <DestinationCard key={dest.slug} destination={dest} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
