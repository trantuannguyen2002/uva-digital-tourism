import React, { useEffect, useMemo, useRef, useState } from 'react'
import './style.css'

const VR360_URL = 'https://vr360.com.vn/projects/ban-do-so-du-lich-daklak/'

const places = [
  {
    id: 'center',
    name: 'Trung tâm Buôn Ma Thuột',
    category: 'Thành phố',
    description: 'Khám phá trung tâm đô thị của Đắk Lắk, nơi thuận tiện để bắt đầu hành trình tìm hiểu văn hóa và đời sống Tây Nguyên.',
    coordinates: [108.0382, 12.6667],
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'draynur',
    name: 'Thác Dray Nur',
    category: 'Thiên nhiên',
    description: 'Thác nước trên sông Sêrêpốk, cách khu vực Buôn Ma Thuột khoảng 25–30 km. Tọa độ tham khảo 12.874°N, 108.798°E.',
    coordinates: [108.798, 12.874],
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'lak',
    name: 'Hồ Lắk',
    category: 'Thiên nhiên',
    description: 'Hồ nước tự nhiên nổi tiếng của Đắk Lắk, cách Buôn Ma Thuột khoảng 56 km về phía nam theo hướng Quốc lộ 27.',
    coordinates: [108.176, 12.44],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'buondon',
    name: 'Buôn Đôn',
    category: 'Văn hóa',
    description: 'Khu vực du lịch gắn với không gian văn hóa các buôn làng và cảnh quan sông Sêrêpốk.',
    coordinates: [107.72, 12.87],
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
  },
]

function MapExperience({ onBack }) {
  const mapContainer = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef([])
  const [selected, setSelected] = useState(places[0])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tất cả')
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState('')

  useEffect(() => {
    let disposed = false
    let map = null

    const initializeMap = async () => {
      try {
        const module = await import('maplibre-gl')
        const maplibregl = module.default
        if (disposed || !mapContainer.current || mapRef.current) return

        map = new maplibregl.Map({
          container: mapContainer.current,
          style: 'https://tiles.openfreemap.org/styles/liberty',
          center: [108.0382, 12.6667],
          zoom: 8.2,
          pitch: 48,
          bearing: -12,
          maxPitch: 65,
          attributionControl: true,
        })
        mapRef.current = map
        map._uvaMaplibre = maplibregl
        map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right')
        map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left')
        map.on('load', () => {
          if (disposed) return
          setMapReady(true)
          try {
            const layers = map.getStyle().layers || []
            const labelLayer = layers.find(layer => layer.type === 'symbol' && layer.layout && layer.layout['text-field'])
            if (!map.getLayer('uva-3d-buildings')) {
              map.addLayer({
                id: 'uva-3d-buildings',
                source: 'openmaptiles',
                'source-layer': 'building',
                type: 'fill-extrusion',
                minzoom: 13,
                filter: ['!=', ['get', 'render_height'], null],
                paint: {
                  'fill-extrusion-color': '#9bb7c8',
                  'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8],
                  'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
                  'fill-extrusion-opacity': 0.72,
                },
              }, labelLayer ? labelLayer.id : undefined)
            }
          } catch (error) {
            console.warn('Không thể bật lớp công trình 3D:', error)
          }
        })
        map.on('error', event => {
          if (event?.error) {
            console.warn('MapLibre:', event.error)
            if (!disposed) setMapError('Bản đồ nền đang gặp sự cố tải dữ liệu. Vui lòng thử lại sau.')
          }
        })
      } catch (error) {
        console.error('Không thể khởi tạo bản đồ:', error)
        if (!disposed) setMapError('Không tải được thư viện bản đồ. Vui lòng tải lại trang.')
      }
    }

    initializeMap()
    return () => {
      disposed = true
      markersRef.current.forEach(marker => marker.remove())
      markersRef.current = []
      if (map) map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return
    const maplibregl = map._uvaMaplibre
    if (!maplibregl) return
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current = places.map(place => {
      const element = document.createElement('button')
      element.className = 'uva-map-marker'
      element.type = 'button'
      element.setAttribute('aria-label', place.name)
      element.innerHTML = '<span></span>'
      element.addEventListener('click', () => {
        setSelected(place)
        map.flyTo({ center: place.coordinates, zoom: 13.5, pitch: 55, duration: 1400 })
      })
      return new maplibregl.Marker({ element, anchor: 'bottom' })
        .setLngLat(place.coordinates)
        .addTo(map)
    })
  }, [mapReady])

  const filteredPlaces = useMemo(() => places.filter(place => {
    const matchesQuery = place.name.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === 'Tất cả' || place.category === category
    return matchesQuery && matchesCategory
  }), [query, category])

  const focusPlace = place => {
    setSelected(place)
    mapRef.current?.flyTo({ center: place.coordinates, zoom: 13.5, pitch: 55, bearing: -18, duration: 1500 })
  }

  const locateMe = () => {
    if (!navigator.geolocation) {
      setMapError('Trình duyệt không hỗ trợ xác định vị trí.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      position => mapRef.current?.flyTo({ center: [position.coords.longitude, position.coords.latitude], zoom: 14, pitch: 55, duration: 1500 }),
      () => setMapError('Không lấy được vị trí. Hãy cấp quyền vị trí cho trình duyệt.')
    )
  }

  return (
    <main className="map-experience">
      <header className="map-topbar">
        <button className="brand-lockup" onClick={onBack} aria-label="Về trang giới thiệu">
          <span className="brand-symbol">Đ</span>
          <span><strong>ĐẮK LẮK</strong><small>BẢN ĐỒ DU LỊCH SỐ</small></span>
        </button>
        <div className="map-top-actions">
          <a className="vr360-link" href={VR360_URL} target="_blank" rel="noreferrer">Trải nghiệm VR360 <span>↗</span></a>
          <button className="back-link" onClick={onBack}>Trang giới thiệu</button>
        </div>
      </header>
      <section className="map-layout">
        <aside className="explore-panel">
          <div className="panel-heading">
            <span className="panel-kicker">KHÁM PHÁ ĐẮK LẮK</span>
            <h1>Điểm đến nổi bật</h1>
            <p>Chọn một địa điểm để xem vị trí trên bản đồ và khám phá thông tin tổng quan.</p>
          </div>
          <label className="search-box">
            <span>⌕</span>
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Tìm điểm đến..." />
          </label>
          <div className="category-tabs">
            {['Tất cả', 'Thiên nhiên', 'Văn hóa', 'Thành phố'].map(item => (
              <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <div className="place-list">
            {filteredPlaces.map(place => (
              <button key={place.id} className={selected.id === place.id ? 'place-row active' : 'place-row'} onClick={() => focusPlace(place)}>
                <img src={place.image} alt="" />
                <span className="place-row-copy"><small>{place.category}</small><strong>{place.name}</strong></span>
                <span className="place-arrow">↗</span>
              </button>
            ))}
            {filteredPlaces.length === 0 && <p className="empty-results">Không tìm thấy địa điểm phù hợp.</p>}
          </div>
          <div className="panel-footnote">Bản đồ nền © OpenFreeMap · © OpenStreetMap</div>
        </aside>
        <div className="map-area">
          <div ref={mapContainer} className="map-canvas" />
          {!mapReady && <div className="map-loading"><span className="loading-ring" />Đang tải bản đồ...</div>}
          {mapError && <div className="map-notice">{mapError}</div>}
          <button className="locate-button" onClick={locateMe} title="Vị trí của tôi">◎ <span>Vị trí của tôi</span></button>
          <article className="selected-place-card">
            <img src={selected.image} alt="" />
            <div><small>{selected.category}</small><strong>{selected.name}</strong><p>{selected.description}</p></div>
            <button onClick={() => mapRef.current?.flyTo({ center: selected.coordinates, zoom: 15, pitch: 58, duration: 1300 })} aria-label="Phóng to địa điểm">＋</button>
          </article>
          <div className="map-caption"><span className="live-dot" /> BẢN ĐỒ TƯƠNG TÁC <span>·</span> ĐẮK LẮK, VIỆT NAM</div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [showMap, setShowMap] = useState(false)
  return showMap ? <MapExperience onBack={() => setShowMap(false)} /> : (
    <main className="welcome-screen">
      <div className="welcome-backdrop" />
      <header className="welcome-header">
        <div className="brand-lockup"><span className="brand-symbol">Đ</span><span><strong>ĐẮK LẮK</strong><small>BẢN ĐỒ DU LỊCH SỐ</small></span></div>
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
