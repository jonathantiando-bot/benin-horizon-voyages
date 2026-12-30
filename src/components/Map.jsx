import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { useLanguage } from '../context/LanguageContext'

function createPinIcon(accent = '#087443', active = false) {
  const size = active ? 38 : 30
  return L.divIcon({
    className: 'custom-pin',
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 6],
    popupAnchor: [0, -(size + 2)],
    html: `
      <svg width="${size}" height="${size + 8}" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.28));">
        <path d="M18 2C9.163 2 2 9.163 2 18C2 29.25 18 42 18 42C18 42 34 29.25 34 18C34 9.163 26.837 2 18 2Z" fill="${accent}" stroke="#FAFAF5" stroke-width="2.5"/>
        <circle cx="18" cy="18" r="6" fill="#F5C542"/>
      </svg>
    `,
  })
}

export function InteractiveMap({
  markers = [],
  center = [8.6, 2.3],
  zoom = 7,
  height = '460px',
  fitToMarkers = true,
  className = '',
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const { lang, pick, t } = useLanguage()

  useEffect(() => {
    if (!containerRef.current) return

    // Destroy previous instance cleanly for React StrictMode safety
    if (mapRef.current) {
      mapRef.current.remove()
      mapRef.current = null
    }

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    const bounds = []

    markers.forEach((m) => {
      if (!m.coords || m.coords.length !== 2) return
      const pinColor = m.accent || (m.region === 'Nord' ? '#D93636' : m.region === 'Centre' ? '#065733' : '#087443')
      const marker = L.marker(m.coords, {
        icon: createPinIcon(pinColor, m.active),
        title: pick(m.name),
      }).addTo(map)

      const imgHtml = m.image
        ? `<img src="${m.image}" alt="${pick(m.name)}" style="width:100%;height:112px;object-fit:cover;display:block;" />`
        : ''
      const badgeHtml = m.region
        ? `<span style="display:inline-block;background:#e6f2ec;color:#087443;font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">${t.common.regions[m.region] || m.region}</span>`
        : ''
      const linkHtml = m.slug
        ? `<a href="/destinations/${m.slug}" style="display:inline-flex;align-items:center;gap:4px;margin-top:8px;font-size:12px;font-weight:700;color:#087443;text-decoration:none;">${t.common.seeDetails} →</a>`
        : ''

      marker.bindPopup(`
        <div style="font-family:'Plus Jakarta Sans',sans-serif;background:#fff;">
          ${imgHtml}
          <div style="padding:10px 12px;">
            ${badgeHtml}
            <div style="font-family:'Playfair Display',Georgia,serif;font-size:15px;font-weight:700;color:#202020;line-height:1.25;">${pick(m.name)}</div>
            ${m.shortDesc ? `<div style="font-size:12px;color:#5C5C56;margin-top:4px;line-height:1.4;">${pick(m.shortDesc)}</div>` : ''}
            ${linkHtml}
          </div>
        </div>
      `)

      bounds.push(m.coords)
    })

    if (fitToMarkers && bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 })
    } else if (bounds.length === 1) {
      map.setView(bounds[0], zoom)
    }

    mapRef.current = map

    // Force size recalculation after mount/layout
    const timer = setTimeout(() => {
      if (mapRef.current) mapRef.current.invalidateSize()
    }, 200)

    return () => {
      clearTimeout(timer)
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [markers, center, zoom, fitToMarkers, lang])

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className={`w-full overflow-hidden rounded-2xl border border-[#202020]/10 bg-[#F2EFE6] shadow-sm ${className}`}
      aria-label="Carte interactive du Bénin"
    />
  )
}
