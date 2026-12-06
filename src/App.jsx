import React, { useState } from 'react'
import './style.css'

const destinations = [
  {
    name: 'Tháp Nghinh Phong',
    note: 'Biểu tượng bên bờ biển',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
    className: 'destination-card card-one',
  },
  {
    name: 'Hải đăng Mũi Điện',
    note: 'Chạm đến bình minh',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
    className: 'destination-card card-two',
  },
  {
    name: 'Nhà thờ Bác Hồ',
    note: 'Dấu ấn văn hóa',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85',
    className: 'destination-card card-three',
  },
]

export default function App() {
  const [language, setLanguage] = useState('vi')
  const [showVr, setShowVr] = useState(false)

  const copy = language === 'vi'
    ? { eyebrow: 'CHẠM ĐẾN NHỮNG HÀNH TRÌNH', title: 'BẢN ĐỒ SỐ DU LỊCH', subtitle: 'TỈNH ĐẮK LẮK', description: 'Khám phá vẻ đẹp thiên nhiên, văn hóa và những điểm đến đặc sắc qua trải nghiệm số sống động.', button: 'Khám phá ngay' }
    : { eyebrow: 'DISCOVER YOUR NEXT JOURNEY', title: 'DIGITAL TOURISM MAP', subtitle: 'ĐẮK LẮK PROVINCE', description: 'Explore nature, culture and remarkable destinations through an immersive digital experience.', button: 'Explore now' }

  if (showVr) {
    return (
      <main className="vr-experience">
        <button className="vr-back-button" onClick={() => setShowVr(false)} aria-label="Quay lại màn hình đầu">← Trang đầu</button>
        <iframe
          className="reference-frame"
          src="https://vr360.com.vn/projects/ban-do-so-du-lich-daklak/"
          title="Bản đồ số du lịch Đắk Lắk – VR360"
          allow="fullscreen; gyroscope; accelerometer; autoplay; xr-spatial-tracking"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </main>
    )
  }

  return (
    <main className="welcome-screen">
      <div className="sky-glow" />
      <div className="top-line">
        <img className="welcome-logo" src="/daklak-tourism-logo.svg" alt="DakLak Tourism" onError={(event) => { event.currentTarget.style.display = "none" }} />
        <span className="top-tag">TRAVEL · CULTURE · DISCOVERY</span>
      </div>

      <section className="hero-content">
        <div className="hero-copy">
          <span className="eyebrow"><i />{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <div className="province-label">{copy.subtitle}</div>
          <p>{copy.description}</p>
          <a className="explore-button" href="https://vr360.com.vn/projects/ban-do-so-du-lich-daklak/">
            <span>{copy.button}</span><b aria-hidden="true">↗</b>
          </a>
          <div className="language-switch" aria-label="Chọn ngôn ngữ">
            <button className={language === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')} aria-label="Tiếng Việt">🇻🇳 <span>VI</span></button>
            <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} aria-label="English">🇬🇧 <span>EN</span></button>
          </div>
        </div>

        <div className="globe-stage" aria-hidden="true">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="earth">
            <div className="earth-shine" />
            <div className="earth-land" />
            <div className="earth-clouds" />
          </div>
          <div className="globe-pin pin-a"><span />ĐẮK LẮK</div>
          <div className="globe-pin pin-b"><span />VIỆT NAM</div>
          {destinations.map((item) => (
            <article className={item.className} key={item.name}>
              <img src={item.image} alt="" />
              <div className="destination-caption"><strong>{item.name}</strong><small>{item.note}</small></div>
            </article>
          ))}
        </div>
      </section>

      <footer className="welcome-footer">
        <span>KHÁM PHÁ · TRẢI NGHIỆM · KẾT NỐI</span>
        <span className="scroll-cue"><i /> KÉO ĐỂ KHÁM PHÁ</span>
        <span>ĐẮK LẮK, VIỆT NAM</span>
      </footer>
    </main>
  )
}
