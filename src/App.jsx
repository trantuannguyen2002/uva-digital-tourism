import { useEffect, useMemo, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'

const places = [
  {id:1,name:'Hồ Lắk',type:'Thiên nhiên',area:'Huyện Lắk',coords:[108.176,12.445],tag:'Mặt hồ giữa đại ngàn',desc:'Hồ nước ngọt tự nhiên nổi bật của Đắk Lắk, gắn với cảnh quan núi rừng, buôn làng và đời sống văn hóa của cộng đồng cư dân địa phương.',time:'1–2 ngày',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=85'},
  {id:2,name:'Thác Dray Nur',type:'Thác nước',area:'Krông Ana',coords:[108.073,12.535],tag:'Dòng thác hùng vĩ',desc:'Điểm tham quan thiên nhiên nổi tiếng với dòng nước đổ qua ghềnh đá giữa không gian xanh của vùng cao nguyên.',time:'2–3 giờ',image:'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1000&q=85'},
  {id:3,name:'Vườn quốc gia Yok Đôn',type:'Sinh thái',area:'Buôn Đôn',coords:[107.74,12.86],tag:'Rừng khộp đặc trưng',desc:'Khu bảo tồn thiên nhiên có hệ sinh thái rừng khộp đặc trưng, phù hợp với các hoạt động tìm hiểu thiên nhiên và đa dạng sinh học.',time:'Nửa ngày',image:'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85'},
  {id:4,name:'Buôn Đôn',type:'Văn hóa',area:'Buôn Đôn',coords:[107.86,12.87],tag:'Không gian văn hóa Tây Nguyên',desc:'Vùng đất gắn với văn hóa cộng đồng, nhà dài, cầu treo và cảnh quan ven sông Sêrêpốk. Nên tìm hiểu các quy định tham quan tại điểm đến trước chuyến đi.',time:'Nửa ngày',image:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1000&q=85'},
  {id:5,name:'Bảo tàng Đắk Lắk',type:'Văn hóa',area:'Buôn Ma Thuột',coords:[108.047,12.684],tag:'Di sản và lịch sử',desc:'Không gian trưng bày, giới thiệu lịch sử, văn hóa và đời sống của các cộng đồng dân tộc trên địa bàn Đắk Lắk.',time:'1–2 giờ',image:'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=1000&q=85'},
  {id:6,name:'Thác Gia Long',type:'Thác nước',area:'Krông Ana',coords:[108.05,12.51],tag:'Dấu ấn giữa rừng xanh',desc:'Một điểm đến thuộc cụm cảnh quan thác trên sông Sêrêpốk, có giá trị tham quan cảnh quan tự nhiên.',time:'1–2 giờ',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85'}
]
const categories=['Tất cả','Thiên nhiên','Thác nước','Sinh thái','Văn hóa']
function Icon({name}) {
 const paths={search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,pin:<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,compass:<><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.4 6-6 2.4 2.4-6 6-2.4Z"/></>,volume:<><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></>,menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,close:<path d="m18 6-12 12M6 6l12 12"/>,layers:<><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>}
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
export default function App(){
 const mapNode=useRef(null), mapRef=useRef(null), markers=useRef([])
 const [active,setActive]=useState(places[0])
 const [category,setCategory]=useState('Tất cả')
 const [query,setQuery]=useState('')
 const [panel,setPanel]=useState(true)
 const [mobileOpen,setMobileOpen]=useState(false)
 const [speaking,setSpeaking]=useState(false)
 const [mapReady,setMapReady]=useState(false)
 const filtered=useMemo(()=>places.filter(p=>(category==='Tất cả'||p.type===category)&&p.name.toLowerCase().includes(query.toLowerCase())),[category,query])
 useEffect(()=>{
   if(!mapNode.current||mapRef.current)return
   const map=new maplibregl.Map({container:mapNode.current,style:'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',center:[108.02,12.68],zoom:8.1,pitch:52,bearing:-12,antialias:true})
   map.addControl(new maplibregl.NavigationControl({showCompass:true}),'bottom-right')
   map.on('load',()=>{
     setMapReady(true)
     const style=map.getStyle()
     const layers=style.layers||[]
     const labelLayer=layers.find(l=>l.type==='symbol'&&l.layout?.['text-field'])
     const vectorSource=Object.entries(style.sources||{}).find(([,s])=>s.type==='vector')
     if(labelLayer&&vectorSource) {
       const sourceId=vectorSource[0]
       const sourceLayer='building'
       try { map.addLayer({id:'uva-3d-buildings',source:sourceId,'source-layer':sourceLayer,filter:['==',['geometry-type'],'Polygon'],type:'fill-extrusion',minzoom:13,paint:{'fill-extrusion-color':'#c5d4cb','fill-extrusion-height':['coalesce',['get','render_height'],7],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':0.72}},labelLayer.id) } catch(e) { console.info('3D building layer unavailable for this basemap') }
     }
   })
   mapRef.current=map
   return()=>{markers.current.forEach(m=>m.remove());map.remove();mapRef.current=null}
 },[])
 useEffect(()=>{
   const map=mapRef.current;if(!map||!mapReady)return
   markers.current.forEach(m=>m.remove());markers.current=[]
   filtered.forEach(p=>{
     const el=document.createElement('button');el.className='map-pin'+(active?.id===p.id?' selected':'');el.type='button';el.setAttribute('aria-label',p.name);el.innerHTML='<span></span>'
     el.addEventListener('click',()=>{setActive(p);setPanel(true);map.flyTo({center:p.coords,zoom:11.5,pitch:58,duration:1300})})
     const marker=new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(p.coords).addTo(map);markers.current.push(marker)
   })
 },[filtered,active,mapReady])
 const choose=p=>{setActive(p);setPanel(true);setMobileOpen(false);mapRef.current?.flyTo({center:p.coords,zoom:11.5,pitch:58,duration:1300})}
 const narrate=()=>{if(!active)return;if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return}const u=new SpeechSynthesisUtterance(active.name+'. '+active.desc);u.lang='vi-VN';u.rate=.92;u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);window.speechSynthesis.cancel();window.speechSynthesis.speak(u);setSpeaking(true)}
 return <main className="app-shell">
  <header className="topbar"><a className="brand" href="#"><span className="brand-mark">ĐL</span><span><b>ĐẮK LẮK</b><small>ĐIỂM ĐẾN CỦA BẠN</small></span></a><nav className="desktop-nav"><a className="nav-active" href="#ban-do">Khám phá</a><a href="#diem-den">Điểm đến</a><a href="#gioi-thieu">Về Đắk Lắk</a></nav><div className="top-actions"><span className="live-dot"></span><span className="live-label">BẢN ĐỒ DU LỊCH SỐ</span><button className="menu-btn" onClick={()=>setMobileOpen(!mobileOpen)}><Icon name="menu"/></button></div></header>
  <section className="hero-strip"><div><span className="eyebrow">CHẠM VÀO MIỀN ĐẤT ĐẠI NGÀN</span><h1>Khám phá Đắk Lắk <i>theo cách của bạn.</i></h1><p>Hành trình qua thiên nhiên, văn hóa và những câu chuyện của vùng đất Tây Nguyên.</p></div><div className="hero-stats"><div><b>06</b><span>ĐIỂM GỢI Ý</span></div><div><b>01</b><span>BẢN ĐỒ TƯƠNG TÁC</span></div></div></section>
  <section className="explorer" id="ban-do">
   <aside className={'sidebar '+(mobileOpen?'sidebar-open':'')}>
    <div className="side-head"><div><span className="eyebrow dark">LÊN KẾ HOẠCH HÀNH TRÌNH</span><h2>Điểm đến nổi bật</h2></div><button className="close-mobile" onClick={()=>setMobileOpen(false)}><Icon name="close"/></button></div>
    <label className="searchbox"><Icon name="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Tìm địa điểm, trải nghiệm..."/></label>
    <div className="filters">{categories.map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="place-list" id="diem-den">{filtered.map((p,i)=><button key={p.id} className={'place-row '+(active?.id===p.id?'place-active':'')} onClick={()=>choose(p)}><span className="place-number">{String(i+1).padStart(2,'0')}</span><span className="place-copy"><b>{p.name}</b><small>{p.type} <i>·</i> {p.area}</small></span><Icon name="arrow"/></button>)}{filtered.length===0&&<p className="empty">Không tìm thấy địa điểm phù hợp.</p>}</div>
    <div className="side-foot"><span className="tiny-compass"><Icon name="compass"/></span><span><b>Khám phá có trách nhiệm</b><small>Tôn trọng thiên nhiên và văn hóa bản địa.</small></span></div>
   </aside>
   <div className="map-wrap"><div ref={mapNode} className="map-canvas"/><div className="map-label"><span className="live-dot"></span> BẢN ĐỒ TƯƠNG TÁC <span className="map-sep">/</span> ĐẮK LẮK</div><div className="map-hint"><Icon name="layers"/> Bản đồ nền OpenStreetMap · Có thể phóng to và xoay góc nhìn</div>
    {active&&panel&&<article className="detail-card"><button className="detail-close" onClick={()=>setPanel(false)}><Icon name="close"/></button><div className="detail-image" style={{backgroundImage:'linear-gradient(0deg,rgba(5,27,23,.5),transparent 60%),url('+active.image+')'}}><span>{active.type}</span><b>{active.tag}</b></div><div className="detail-content"><span className="eyebrow dark">GỢI Ý KHÁM PHÁ</span><h3>{active.name}</h3><p>{active.desc}</p><div className="detail-meta"><span><Icon name="pin"/>{active.area}</span><span>◷ {active.time}</span></div><div className="detail-actions"><button className="primary-btn" onClick={()=>mapRef.current?.flyTo({center:active.coords,zoom:13,pitch:62,duration:1400})}>Xem trên bản đồ <Icon name="arrow"/></button><button className={'audio-btn '+(speaking?'is-speaking':'')} onClick={narrate}><Icon name="volume"/>{speaking?'Dừng thuyết minh':'Nghe thuyết minh'}</button></div></div></article>}
   </div>
  </section>
  <footer id="gioi-thieu"><div className="footer-brand"><span className="brand-mark">ĐL</span><b>ĐẮK LẮK</b></div><span>UVA DIGITAL TOURISM <i>·</i> BẢN ĐỒ SỐ DU LỊCH</span><span className="footer-note">Thông tin điểm đến cần được xác minh và cập nhật từ đơn vị quản lý trước khi phát hành chính thức.</span></footer>
 </main>
}