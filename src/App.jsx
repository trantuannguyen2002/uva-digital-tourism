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
  return (
    <main className="vr360-experience">
      <iframe
        className="vr360-frame"
        src={VR360_URL}
        title="Bản đồ số du lịch tỉnh Đắk Lắk"
        allow="fullscreen; geolocation; accelerometer; gyroscope; autoplay"
        allowFullScreen
        loading="eager"
      />
      <button className="vr360-back-button" onClick={onBack} type="button">
        <span aria-hidden="true">←</span> Quay lại
      </button>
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
