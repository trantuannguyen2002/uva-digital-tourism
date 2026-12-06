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
  const [frameFailed, setFrameFailed] = useState(false)

  return (
    <main className="vr360-embed-screen">
      <iframe
        className="vr360-embed-frame"
        src={VR360_URL}
        title="Bản đồ số du lịch tỉnh Đắk Lắk - VR360"
        allow="fullscreen; geolocation; accelerometer; gyroscope; magnetometer"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onError={() => setFrameFailed(true)}
      />
      <button className="vr360-return-home" type="button" onClick={onBack}>
        ← Trang chủ UVA
      </button>
      {frameFailed && (
        <div className="vr360-embed-fallback">
          <strong>Không thể nhúng trực tiếp website VR360.</strong>
          <p>Website mẫu có thể đang giới hạn hiển thị trong iframe. Mở trải nghiệm gốc trong tab mới để xem đầy đủ.</p>
          <a href={VR360_URL} target="_blank" rel="noreferrer">Mở bản đồ VR360 ↗</a>
        </div>
      )}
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
