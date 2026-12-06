import React, { useEffect, useMemo, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'
import './style.css'

const VR360_URL = 'https://vr360.com.vn/projects/ban-do-so-du-lich-daklak/'

const places = [
  {
    id: 'center',
    name: 'Quảng trường 10/3',
    category: 'Văn hóa',
    area: 'Buôn Ma Thuột',
    description: 'Không gian sinh hoạt cộng đồng ở trung tâm Buôn Ma Thuột, thuận tiện để bắt đầu hành trình khám phá thành phố.',
    coordinates: [108.0382, 12.6667],
  },
  {
    id: 'draynur',
    name: 'Thác Dray Nur',
    category: 'Thiên nhiên',
    area: 'Krông Ana',
    description: 'Thắng cảnh thác nước nổi bật trên dòng Sêrêpốk, với không gian thiên nhiên đặc trưng của Tây Nguyên.',
    coordinates: [108.062, 12.493],
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'lak',
    name: 'Hồ Lắk',
    category: 'Thiên nhiên',
    area: 'Liên Sơn, Lắk',
    description: 'Hồ nước ngọt tự nhiên nổi tiếng, gắn với cảnh quan núi rừng và đời sống văn hóa của cộng đồng địa phương.',
    coordinates: [108.177, 12.443],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'buondon',
    name: 'Buôn Đôn',
    category: 'Văn hóa',
    area: 'Buôn Đôn',
    description: 'Vùng đất giàu bản sắc văn hóa các dân tộc Tây Nguyên, gắn với cảnh quan sông Sêrêpốk và du lịch cộng đồng.',
    coordinates: [107.72, 12.876],
  },
  {
    id: 'coffeemuseum',
    name: 'Bảo tàng Thế giới Cà phê',
    category: 'Văn hóa',
    area: 'Buôn Ma Thuột',
    description: 'Không gian trưng bày và trải nghiệm văn hóa cà phê, một dấu ấn đặc trưng của Buôn Ma Thuột.',
    coordinates: [108.044, 12.657],
  },
  {
    id: 'yokdon',
    name: 'Vườn quốc gia Yok Đôn',
    category: 'Thiên nhiên',
    area: 'Buôn Đôn',
    description: 'Khu bảo tồn thiên nhiên có hệ sinh thái rừng khộp đặc trưng, phù hợp cho hoạt động tìm hiểu thiên nhiên.',
    coordinates: [107.72, 12.91],
  },
]

const categories = ['Tất cả', 'Thiên nhiên', 'Văn hóa']

function MapExperience({ onBack }) {
  const mapNode = useRef(null)
  const mapRef = useRef(null)
  const markerRefs = useRef([])
  const [selectedId, setSelectedId] = useState('draynur')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tất cả')
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState(false)

  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('vi')
    return places.filter((place) => {
      const matchesCategory = category === 'Tất cả' || place.category === category
      const matchesQuery = !q || [place.name, place.area, place.category].some((value) => value.toLocaleLowerCase('vi').includes(q))
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  const selectedPlace = places.find((place) => place.id === selectedId) || places[0]

  useEffect(() => {
    let cancelled = false
    let map = null
    let resizeObserver = null
    let markers = []

    // Load the heavy WebGL map library only after the user opens the map.
    // This keeps the initial landing page small and prevents a blank first load.
    import('maplibre-gl').then(({ default: maplibregl }) => {
      if (cancelled || !mapNode.current || mapRef.current) return

      map = new maplibregl.Map({
        container: mapNode.current,
        style: {
          version: 8,
          sources: {
            osm: {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap contributors',
            },
          },
          layers: [{ id: 'osm', type: 'raster', source: 'osm', minzoom: 0, maxzoom: 19 }],
        },
        center: [108.04, 12.66],
        zoom: 8.2,
        minZoom: 5,
        maxZoom: 18,
        pitch: 0,
        attributionControl: true,
      })

      mapRef.current = map
      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right')
      map.addControl(new maplibregl.ScaleControl({ maxWidth: 100, unit: 'metric' }), 'bottom-right')

      resizeObserver = typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => map?.resize())
        : null
      if (resizeObserver && mapNode.current) resizeObserver.observe(mapNode.current)
      requestAnimationFrame(() => requestAnimationFrame(() => map?.resize()))

      map.on('error', (event) => {
        console.error('DakLak map error:', event?.error || event)
        if (!map?.isStyleLoaded()) setMapError(true)
      })

      markers = places.map((place) => {
        const el = document.createElement('button')
        el.type = 'button'
        el.className = 'uva-map-marker'
        el.setAttribute('aria-label', place.name)
        el.innerHTML = '<span></span>'
        el.addEventListener('click', () => setSelectedId(place.id))
        return new maplibregl.Marker({ element: el, anchor: 'bottom' })
          .setLngLat(place.coordinates)
          .addTo(map)
      })
      markerRefs.current = markers

      map.once('load', () => {
        map?.resize()
        setMapReady(true)
        setMapError(false)
      })
    }).catch((error) => {
      console.error('Unable to initialize DakLak map:', error)
      if (!cancelled) setMapError(true)
    })

    return () => {
      cancelled = true
      resizeObserver?.disconnect()
      markers.forEach((marker) => marker.remove())
      markerRefs.current = []
      map?.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!mapRef.current || !selectedPlace) return
    mapRef.current.flyTo({
      center: selectedPlace.coordinates,
      zoom: Math.max(mapRef.current.getZoom(), 10.5),
      speed: 0.8,
      curve: 1.35,
      essential: true,
    })
  }, [selectedId])

  useEffect(() => {
    markerRefs.current.forEach((marker, index) => {
      const element = marker.getElement()
      const place = places[index]
      element.classList.toggle('is-active', place.id === selectedId)
      element.classList.toggle('is-muted', !filteredPlaces.some((item) => item.id === place.id))
    })
  }, [selectedId, filteredPlaces])

  const locate = () => {
    if (!navigator.geolocation || !mapRef.current) return
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => mapRef.current?.flyTo({ center: [coords.longitude, coords.latitude], zoom: 13 }),
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  return (
    <main className="map-experience">
      <header className="map-topbar">
        <button className="map-brand" onClick={onBack} type="button" aria-label="Quay lại trang đầu">
          <img src="/daklak-tourism-logo.svg" alt="DakLak tourism" />
          <span className="map-brand-divider" />
          <span className="map-brand-caption">BẢN ĐỒ SỐ DU LỊCH</span>
        </button>
        <div className="map-top-actions">
          <a className="vr360-link" href={VR360_URL} target="_blank" rel="noreferrer">Trải nghiệm VR360 <span>↗</span></a>
          <button className="back-link" onClick={onBack} type="button">← Trang chủ</button>
        </div>
      </header>

      <div className="map-layout">
        <aside className="explore-panel">
          <div className="panel-heading">
            <span className="panel-kicker">KHÁM PHÁ ĐẮK LẮK</span>
            <h1>Điểm đến nổi bật</h1>
            <p>Tìm kiếm địa danh, khám phá văn hóa và thiên nhiên trên bản đồ tương tác.</p>
          </div>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm điểm đến, khu vực..." />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Xóa tìm kiếm">×</button>}
          </label>
          <div className="category-tabs" aria-label="Lọc loại điểm đến">
            {categories.map((item) => (
              <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)} type="button">{item}</button>
            ))}
          </div>
          <div className="place-list">
            {filteredPlaces.map((place, index) => (
              <button key={place.id} className={`place-row ${selectedId === place.id ? 'active' : ''}`} onClick={() => setSelectedId(place.id)} type="button">
                <span className="place-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="place-row-copy">
                  <small>{place.category.toUpperCase()} · {place.area}</small>
                  <strong>{place.name}</strong>
                </span>
                <span className="place-arrow">↗</span>
              </button>
            ))}
            {filteredPlaces.length === 0 && <p className="empty-results">Không tìm thấy địa điểm phù hợp.</p>}
          </div>
          <div className="panel-footnote">DỮ LIỆU ĐIỂM ĐẾN THAM KHẢO · BẢN ĐỒ NỀN OPENSTREETMAP</div>
        </aside>

        <section className="map-area" aria-label="Bản đồ du lịch Đắk Lắk">
          <div className="map-map-heading"><span>ĐẮK LẮK</span><i /> BẢN ĐỒ KHÁM PHÁ</div>
          <div ref={mapNode} className="map-canvas" />
          {!mapReady && !mapError && <div className="map-loading"><span className="loading-ring" /> Đang tải bản đồ...</div>}
          {mapError && !mapReady && <div className="map-loading map-load-error"><div><strong>Chưa tải được bản đồ nền</strong><p>Kiểm tra kết nối mạng rồi tải lại trang để thử lại.</p><button type="button" onClick={() => window.location.reload()}>Tải lại</button></div></div>}
          <button className="locate-button" onClick={locate} type="button">◎ Vị trí của tôi</button>
          {selectedPlace && (
            <article className="selected-place-card">
              <div className="selected-place-number">ĐIỂM ĐẾN ĐANG CHỌN <b>{String(places.findIndex((item) => item.id === selectedPlace.id) + 1).padStart(2, '0')}</b></div>
              <div className="selected-place-content">
                <div>
                  <small>{selectedPlace.category} · {selectedPlace.area}</small>
                  <strong>{selectedPlace.name}</strong>
                  <p>{selectedPlace.description}</p>
                </div>
                <button onClick={() => setSelectedId('center')} type="button" aria-label="Đóng thông tin">×</button>
              </div>
              <div className="selected-place-coordinates">{selectedPlace.coordinates[1].toFixed(3)}°N <span>·</span> {selectedPlace.coordinates[0].toFixed(3)}°E</div>
            </article>
          )}
          <div className="map-caption"><span className="live-dot" /> BẢN ĐỒ TƯƠNG TÁC <i /> PHÓNG TO · THU NHỎ · DI CHUYỂN</div>
        </section>
      </div>
    </main>
  )
}

export default function App() {
  const [showMap, setShowMap] = useState(false)
  return showMap ? <MapExperience onBack={() => setShowMap(false)} /> : (
    <main className="welcome-screen">
      <div className="welcome-backdrop" />
      <header className="welcome-header">
        <div className="brand-lockup"><img className="daklak-tourism-logo" src="/daklak-tourism-logo.svg" alt="DakLak tourism" /></div>
        <span className="header-note">EXPLORE · EXPERIENCE · CONNECT</span>
      </header>
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="welcome-eyebrow"><i /> HÀNH TRÌNH KHÁM PHÁ TÂY NGUYÊN</span>
          <h1>Chạm vào vẻ đẹp<br/><em>Đắk Lắk</em></h1>
          <p>Khám phá những điểm đến thiên nhiên, văn hóa và dấu ấn đặc trưng của vùng đất Tây Nguyên qua bản đồ du lịch tương tác.</p>
          <button className="start-button" onClick={() => setShowMap(true)}>Khám phá ngay <span>→</span></button>
          <div className="welcome-meta"><span>04 ĐIỂM ĐẾN GỢI Ý</span><i/><span>BẢN ĐỒ TƯƠNG TÁC 3D</span></div>
        </div>
        <div className="welcome-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="visual-globe"><div className="globe-continent"/><div className="globe-highlight"/></div>
          <div className="visual-card visual-card-top"><img src={places[1].image} alt=""/><span><small>THIÊN NHIÊN</small><strong>Thác Dray Nur</strong></span></div>
          <div className="visual-card visual-card-bottom"><img src={places[2].image} alt=""/><span><small>KHÁM PHÁ</small><strong>Hồ Lắk</strong></span></div>
          <div className="visual-coordinate">12°40'00"N<br/>108°02'00"E</div>
        </div>
      </section>
      <footer className="welcome-footer"><span>ĐẮK LẮK · VIỆT NAM</span><span>THIÊN NHIÊN & VĂN HÓA TÂY NGUYÊN</span><span>SCROLL TO EXPLORE ↓</span></footer>
    </main>
  )
}
