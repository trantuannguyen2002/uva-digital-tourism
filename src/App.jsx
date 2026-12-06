import { useEffect, useRef, useState } from 'react'
import './style.css'

const destinations = [
 {id:1,name:'Tháp Nghinh Phong',region:'Tuy Hòa',type:'Kiến trúc – Biểu tượng',desc:'Công trình kiến trúc biểu tượng bên bờ biển Tuy Hòa, lấy cảm hứng từ truyền thuyết Lạc Long Quân và Âu Cơ.',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85',lat:13.0882,lng:109.3267},
 {id:2,name:'Vịnh Xuân Đài',region:'Sông Cầu',type:'Danh lam thắng cảnh',desc:'Vịnh biển với cảnh quan núi, đảo và làng chài ven bờ đặc trưng.',image:'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=85',lat:13.478,lng:109.24},
 {id:3,name:'Gành Đá Đĩa',region:'Tuy An',type:'Danh lam thắng cảnh',desc:'Danh thắng địa chất nổi tiếng với những khối đá bazan xếp lớp độc đáo bên bờ biển.',image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=85',lat:13.3622,lng:109.2893},
 {id:4,name:'Bảo tàng Đắk Lắk',region:'Buôn Ma Thuột',type:'Văn hóa – Lịch sử',desc:'Không gian lưu giữ, giới thiệu lịch sử, văn hóa và đời sống của các cộng đồng dân tộc tại Đắk Lắk.',image:'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=900&q=85',lat:12.6843,lng:108.0472},
 {id:5,name:'Đình Lạc Giao',region:'Buôn Ma Thuột',type:'Di tích – Tâm linh',desc:'Di tích văn hóa tín ngưỡng gắn với quá trình hình thành và phát triển của cộng đồng người Việt tại Buôn Ma Thuột.',image:'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900&q=85',lat:12.6820,lng:108.0440},
 {id:6,name:'Hòn Yến',region:'Tuy An',type:'Danh lam thắng cảnh',desc:'Cụm thắng cảnh biển với địa hình đá tự nhiên và hệ sinh thái ven bờ đặc sắc.',image:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=85',lat:13.257,lng:109.30},
 {id:7,name:'Hải Đăng – Mũi Điện',region:'Đông Hòa',type:'Thiên nhiên – Biển',desc:'Khu vực mũi đất ven biển với ngọn hải đăng và tầm nhìn rộng ra đại dương.',image:'https://images.unsplash.com/photo-1498623116890-37e912163d5d?w=900&q=85',lat:12.887,lng:109.463},
 {id:8,name:'Nhà thờ Bác Hồ',region:'Sơn Hòa',type:'Di tích lịch sử',desc:'Địa chỉ đỏ gắn với truyền thống cách mạng và hoạt động tưởng niệm Chủ tịch Hồ Chí Minh.',image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85',lat:13.05,lng:108.97},
 {id:9,name:'Tháp Nhạn',region:'Tuy Hòa',type:'Di tích – Kiến trúc',desc:'Công trình kiến trúc Chăm Pa trên núi Nhạn, là dấu ấn văn hóa nổi bật của vùng đất Phú Yên.',image:'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900&q=85',lat:13.085,lng:109.31},
 {id:10,name:'Di tích lịch sử Vũng Rô',region:'Đông Hòa',type:'Di tích lịch sử',desc:'Địa danh lịch sử gắn với tuyến vận tải chiến lược trên biển trong kháng chiến.',image:'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=85',lat:12.87,lng:109.42},
 {id:11,name:'Nhà đày Buôn Ma Thuột',region:'Buôn Ma Thuột',type:'Di tích lịch sử',desc:'Di tích lịch sử ghi dấu những năm tháng đấu tranh cách mạng và tinh thần kiên cường của các chiến sĩ.',image:'https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=900&q=85',lat:12.6811,lng:108.0451},
 {id:12,name:'Biệt điện Bảo Đại',region:'Buôn Ma Thuột',type:'Di tích – Kiến trúc',desc:'Công trình kiến trúc gắn với dấu ấn lịch sử của vùng đất cao nguyên.',image:'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900&q=85',lat:12.6867,lng:108.0447}
]
const groups=['Tất cả địa điểm','Di tích lịch sử','Danh lam thắng cảnh','Văn hóa – Lịch sử','Thiên nhiên – Biển']
const panoramaDemo='https://pannellum.org/images/alma.jpg'

function Logo(){return <a className="daklak-logo" href="#" aria-label="DakLak tourism"><svg viewBox="0 0 300 58"><path d="M2 3h22L2 25Z" fill="#d20b32"/><text x="10" y="46" fontFamily="Georgia,serif" fontWeight="bold" fontSize="38" fill="#d20b32">DakLak</text><text x="155" y="46" fontFamily="Georgia,serif" fontWeight="bold" fontSize="36" fill="#171717">tourism</text></svg></a>}
function App(){
 const viewerEl=useRef(null),viewerRef=useRef(null)
 const [active,setActive]=useState(destinations[3]),[search,setSearch]=useState(''),[group,setGroup]=useState('Tất cả địa điểm'),[drawer,setDrawer]=useState(false),[gyro,setGyro]=useState(false),[audio,setAudio]=useState(false),[showInfo,setShowInfo]=useState(true),[notice,setNotice]=useState(true)
 const [fullscreen,setFullscreen]=useState(false)
 const filtered=destinations.filter(d=>(group==='Tất cả địa điểm'||d.type===group||((group==='Di tích lịch sử')&&d.type.includes('Di tích'))||((group==='Danh lam thắng cảnh')&&d.type==='Danh lam thắng cảnh'))&&d.name.toLocaleLowerCase('vi').includes(search.toLocaleLowerCase('vi')))
 useEffect(()=>{
  let cancelled=false
  const css=document.createElement('link');css.rel='stylesheet';css.href='https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';document.head.appendChild(css)
  const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';script.async=true
  script.onload=()=>{if(cancelled||!viewerEl.current||!window.pannellum)return
   viewerRef.current=window.pannellum.viewer(viewerEl.current,{type:'equirectangular',panorama:panoramaDemo,autoLoad:true,showControls:false,showFullscreenCtrl:false,showZoomCtrl:false,mouseZoom:true,draggable:true,keyboardZoom:true,compass:false,autoRotate:-1.5,pitch:0,yaw:0,hfov:105,hotSpots:[{pitch:-4,yaw:42,type:'info',text:'Điểm tương tác minh họa – cần thay bằng dữ liệu panorama thực tế.'},{pitch:2,yaw:-68,type:'info',text:'Hotspot điều hướng sẽ được cấu hình theo ảnh 360° của từng địa điểm.'}]})
  }
  document.body.appendChild(script)
  return()=>{cancelled=true;try{viewerRef.current?.destroy()}catch{};viewerRef.current=null;script.remove();css.remove()}
 },[])
 useEffect(()=>{if(!viewerRef.current)return;viewerRef.current.setYaw(0,800);viewerRef.current.setPitch(0,800);viewerRef.current.setHfov(105,800)},[active.id])
 useEffect(()=>{if(!audio){window.speechSynthesis?.cancel();return}const u=new SpeechSynthesisUtterance(active.name+'. '+active.desc);u.lang='vi-VN';u.rate=.92;u.onend=()=>setAudio(false);window.speechSynthesis?.speak(u);return()=>window.speechSynthesis?.cancel()},[audio,active])
 const choose=d=>{setActive(d);setDrawer(false);setShowInfo(true)}
 const toggleGyro=()=>{if(!viewerRef.current)return;const next=!gyro;setGyro(next);if(next){try{viewerRef.current.startOrientation()}catch{setGyro(false);alert('Thiết bị hoặc trình duyệt chưa hỗ trợ cảm biến chuyển động.')}}else{try{viewerRef.current.stopOrientation()}catch{}}}
 const full=()=>{const el=document.querySelector('.tour-shell');if(!document.fullscreenElement){el?.requestFullscreen?.();setFullscreen(true)}else{document.exitFullscreen?.();setFullscreen(false)}}
 return <div className="tour-shell">
  <div className="panorama-stage"><div className="pano" ref={viewerEl}/><div className="pano-shade"/>
   <header className="topbar"><button className="menu-btn" onClick={()=>setDrawer(!drawer)} aria-label="Mở danh sách"><span/><span/><span/></button><Logo/><div className="top-actions"><span className="live-label"><i/> TRẢI NGHIỆM THỰC TẾ ẢO</span><button onClick={()=>setShowInfo(!showInfo)} title="Thông tin điểm đến">ⓘ</button><button onClick={full} title="Toàn màn hình">⛶</button></div></header>
   <div className="scene-title"><small>ĐẮK LẮK TOURISM · VIRTUAL TOUR</small><h1>{active.name}</h1><span>{active.region} <b>·</b> {active.type}</span></div>
   <div className="scene-hint"><span className="drag-icon">↔</span><span>Kéo để xoay 360°<small>Cuộn hoặc chụm hai ngón tay để phóng to</small></span></div>
   <div className="scene-nav"><button onClick={()=>choose(destinations[(destinations.findIndex(d=>d.id===active.id)+destinations.length-1)%destinations.length])} aria-label="Điểm trước">‹</button><button onClick={()=>choose(destinations[(destinations.findIndex(d=>d.id===active.id)+1)%destinations.length])} aria-label="Điểm tiếp theo">›</button></div>
   <button className="overview-btn" onClick={()=>{choose(destinations[3]);viewerRef.current?.setYaw(0,700);viewerRef.current?.setPitch(0,700);viewerRef.current?.setHfov(105,700)}}>⌂ <span>Về tổng quan</span></button>
   <div className="viewer-controls"><button onClick={()=>viewerRef.current?.setHfov(Math.max(45,viewerRef.current.getHfov()-12),300)} title="Phóng to">＋</button><button onClick={()=>viewerRef.current?.setHfov(Math.min(120,viewerRef.current.getHfov()+12),300)} title="Thu nhỏ">−</button><button className={gyro?'active':''} onClick={toggleGyro} title="Chế độ con quay hồi chuyển">⌖</button><button onClick={()=>viewerRef.current?.setAutoRotate(viewerRef.current.isAutoRotating()?0:-1.5)} title="Tự động xoay">⟳</button></div>
   {showInfo&&<aside className="info-card"><button className="info-close" onClick={()=>setShowInfo(false)}>×</button><div className="info-image" style={{backgroundImage:'url('+active.image+')'}}/><div className="info-content"><small>THÔNG TIN ĐIỂM ĐẾN</small><h2>{active.name}</h2><p>{active.desc}</p><div className="info-meta"><span>⌖ {active.region}</span><span>◉ {active.type}</span></div><button className="audio-btn" onClick={()=>setAudio(!audio)}>{audio?'Ⅱ Dừng thuyết minh':'▶ Nghe thuyết minh'}</button></div></aside>}
   {notice&&<div className="demo-notice"><span>i</span><div><b>Không gian panorama minh họa</b><small>Đang chờ bộ ảnh 360° thực tế của từng điểm đến.</small></div><button onClick={()=>setNotice(false)}>×</button></div>}
   <button className="open-places" onClick={()=>setDrawer(!drawer)}>☷ <span>Danh sách điểm đến</span></button>
   <div className="bottom-strip"><div className="strip-heading"><span>KHÁM PHÁ ĐIỂM ĐẾN</span><small>{destinations.length} ĐỊA ĐIỂM</small></div><div className="thumb-list">{destinations.map((d,i)=><button key={d.id} className={'thumb '+(active.id===d.id?'current':'')} onClick={()=>choose(d)}><img src={d.image} alt=""/><span className="thumb-number">{String(i+1).padStart(2,'0')}</span><span className="thumb-name">{d.name}</span></button>)}</div></div>
  </div>
  <div className={'drawer-backdrop '+(drawer?'visible':'')} onClick={()=>setDrawer(false)}/>
  <aside className={'destination-drawer '+(drawer?'drawer-open':'')}><div className="drawer-head"><div><small>DAKLAK TOURISM</small><h2>Danh sách điểm đến</h2><p>Chọn địa điểm để bắt đầu khám phá</p></div><button onClick={()=>setDrawer(false)}>×</button></div><label className="drawer-search">⌕ <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Tìm kiếm địa điểm..."/></label><div className="filter-list">{groups.map(g=><button className={group===g?'selected':''} key={g} onClick={()=>setGroup(g)}>{g}</button>)}</div><div className="drawer-list">{filtered.map((d,i)=><button key={d.id} className={'drawer-place '+(active.id===d.id?'selected':'')} onClick={()=>choose(d)}><img src={d.image} alt=""/><span><b>{d.name}</b><small>{d.region} · {d.type}</small></span><i>↗</i></button>)}{!filtered.length&&<p className="empty">Không tìm thấy địa điểm phù hợp.</p>}</div><div className="drawer-foot">© DAKLAK TOURISM <span>UVA DIGITAL TOURISM</span></div></aside>
 </div>
}
export default App
