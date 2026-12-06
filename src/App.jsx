import React from 'react'
import './style.css'

export default function App(){
 return <main className="reference-shell">
  <iframe
   className="reference-frame"
   src="https://vr360.com.vn/projects/ban-do-so-du-lich-daklak/"
   title="Bản đồ số du lịch Đắk Lắk – trải nghiệm VR360"
   allow="fullscreen; gyroscope; accelerometer; autoplay; xr-spatial-tracking"
   allowFullScreen
   referrerPolicy="strict-origin-when-cross-origin"
  />
  <div className="brand-ribbon" aria-label="DakLak Tourism">
   <span className="brand-symbol">D</span><span><b>DakLak</b><small>TOURISM</small></span>
  </div>
 </main>
}
