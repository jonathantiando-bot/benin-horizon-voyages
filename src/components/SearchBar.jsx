import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Compass } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const REGION_KEYS = ['Sud', 'Centre', 'Nord']
const CATEGORY_KEYS = [
  'Plages & Lagunes',
  'Patrimoine & Histoire',
  'Nature & Safari',
  'Culture & Traditions',
  'Urbain & Art',
]

export function SearchBar({
  variant = 'hero',
  query: controlledQuery,
  region: controlledRegion,
  category: controlledCategory,
  onQueryChange,
  onRegionChange,
  onCategoryChange,
  onSubmit,
}) {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [localQuery, setLocalQuery] = useState('')
  const [localRegion, setLocalRegion] = useState('')
  const [localCategory, setLocalCategory] = useState('')

  const q = controlledQuery !== undefined ? controlledQuery : localQuery
  const reg = controlledRegion !== undefined ? controlledRegion : localRegion
  const cat = controlledCategory !== undefined ? controlledCategory : localCategory

  const handleQuery = (v) => (onQueryChange ? onQueryChange(v) : setLocalQuery(v))
  const handleRegion = (v) => (onRegionChange ? onRegionChange(v) : setLocalRegion(v))
  const handleCategory = (v) => (onCategoryChange ? onCategoryChange(v) : setLocalCategory(v))

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (onSubmit) {
      onSubmit({ q, region: reg, category: cat })
      return
    }
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (reg) params.set('region', reg)
    if (cat) params.set('category', cat)
    const qs = params.toString()
    navigate(qs ? `/destinations?${qs}` : '/destinations')
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className={`w-full rounded-2xl p-2 sm:p-2.5 ${
        variant === 'hero'
          ? 'bg-white/95 shadow-2xl shadow-black/25 backdrop-blur-md ring-1 ring-black/5'
          : 'bg-white shadow-sm border border-[#202020]/10'
      }`}
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.5fr_1fr_1.15fr_auto] md:items-center">
        <label className="flex items-center gap-2.5 rounded-xl bg-[#FAFAF5] px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[#087443]/30">
          <Search className="h-4 w-4 shrink-0 text-[#087443]" />
          <input
            type="text"
            value={q}
            onChange={(e) => handleQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-sm text-[#202020] placeholder:text-[#5C5C56]/75 focus:outline-none"
          />
        </label>

        <label className="flex items-center gap-2 rounded-xl bg-[#FAFAF5] px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[#087443]/30">
          <MapPin className="h-4 w-4 shrink-0 text-[#087443]" />
          <select
            value={reg}
            onChange={(e) => handleRegion(e.target.value)}
            aria-label={t.search.regionLabel}
            className="w-full bg-transparent text-sm text-[#202020] focus:outline-none cursor-pointer"
          >
            <option value="">{t.search.allRegions}</option>
            {REGION_KEYS.map((r) => (
              <option key={r} value={r}>
                {t.common.regions[r]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 rounded-xl bg-[#FAFAF5] px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[#087443]/30">
          <Compass className="h-4 w-4 shrink-0 text-[#087443]" />
          <select
            value={cat}
            onChange={(e) => handleCategory(e.target.value)}
            aria-label={t.search.categoryLabel}
            className="w-full bg-transparent text-sm text-[#202020] focus:outline-none cursor-pointer"
          >
            <option value="">{t.search.allCategories}</option>
            {CATEGORY_KEYS.map((c) => (
              <option key={c} value={c}>
                {t.common.categories[c]}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087443] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#065733] cursor-pointer active:scale-[0.98]"
        >
          <Search className="h-4 w-4" />
          <span>{t.search.submit}</span>
        </button>
      </div>
    </form>
  )
}
