import React from 'react'
import { createRoot } from 'react-dom/client'
import 'maplibre-gl/dist/maplibre-gl.css'
import './style.css'
import App from './App.jsx'

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.error('DakLak Tourism render error:', error) }
  render() {
    if (this.state.failed) {
      return <main style={{minHeight:'100dvh',display:'grid',placeItems:'center',padding:24,background:'#063b68',color:'#fff',fontFamily:'Arial,sans-serif',textAlign:'center'}}>
        <div><h1>Đắk Lắk Tourism</h1><p>Trang đang gặp lỗi hiển thị. Vui lòng tải lại trang.</p><button onClick={() => location.reload()} style={{padding:'12px 22px',border:0,borderRadius:24,background:'#16a9d4',color:'#fff'}}>Tải lại</button></div>
      </main>
    }
    return this.props.children
  }
}
const rootElement = document.getElementById('root')
if (rootElement) {
  rootElement.innerHTML = ''
  rootElement.style.minHeight = '100dvh'
  createRoot(rootElement).render(<AppErrorBoundary><App /></AppErrorBoundary>)
}
