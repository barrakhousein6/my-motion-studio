const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// Reference-frame coordinates. Each passage remaps these landmarks to speech.
const marks=[0,140,323,507,691,786,896]
const orange='var(--orange)',ink='var(--ink)',white='#fff'
const all=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const clamp=v=>Math.min(1,Math.max(0,v))
const group=(id,x,y,size,content,angle=0,extra='')=>`<g data-layer="${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" ${extra}>${content}</g>`
const circle=(x,y,r,color=orange)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const path=(d,fill=ink,stroke='none',weight=0,attr='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}" ${attr}/>`
const label=(s,y,width,h,color=ink,italic=false,x=0)=>`<text x="${x}" y="${y}" font-family="${italic?'Georgia,serif':'Poster'}" font-style="${italic?'italic':'normal'}" font-size="${h*(italic?1.15:1.15)}" text-anchor="middle" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="${color}">${safe(s)}</text>`
const photo=(name,x,y,w,h,angle=0)=>group(name,x,y,1,`<image x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" href="${window.pictures?.[name]||'assets/'+name+'.png'}"/>`,angle,'filter="url(#lift)"')
const clip=(id,shape,inside)=>`<clipPath id="${id}">${shape.startsWith('<')?shape:path(shape)}</clipPath><g clip-path="url(#${id})">${inside}</g>`
const defs=`<defs>
<pattern id="grid" width="63" height="63" patternUnits="userSpaceOnUse"><path d="M63 0H0V63" stroke="#70685b" opacity=".2" stroke-width="2" fill="none"/></pattern>
<filter id="light" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="lift" x="-30%" y="-30%" width="170%" height="170%"><feDropShadow dx="4" dy="7" stdDeviation="4" flood-opacity=".27"/></filter>
<linearGradient id="ray" x2=".7" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs>`
function sheet(dark=false,offset=0){
 const shadow=path('M-900 -400H1800V-255L-900 960ZM-900 1180L1800 -35V18L-900 1233ZM-900 1570L1800 355V398L-900 1613ZM-900 1810L1800 595V2000H-900ZM295 -10H345V1300H295Z','#383125')
 return `<rect width="720" height="1280" fill="${dark?'#282727':'var(--paper)'}"/><rect width="720" height="1280" fill="url(#grid)" opacity="${dark?.3:1}"/><g filter="url(#light)" opacity=".13" transform="translate(${offset} -118)">${shadow}</g>`
}
// Deterministic torn-paper edge for repeatable scrubbing.
function tear(y,slope){
 return 'M-100 '+(y-100*slope)+all(117,i=>{const x=i*8-92;return ' L'+x+' '+(y+slope*x+5*Math.sin(i*33)+9*Math.sin(i*.22)+3*Math.cos(i*7.2))})
}
function render(seconds){
 const index=Math.max(0,passages.findLastIndex(p=>seconds>=p.times[0]))
 let P=passages[index],a=P.times,j=Math.min(5,a.findLastIndex(t=>seconds>=t))
 const f=marks[j]+(marks[j+1]-marks[j])*animationTime(index*6+j,clamp((seconds-a[j])/(a[j+1]-a[j])))
 const u=(a,b)=>clamp((f-a)/(b-a)),out=(a,b)=>1-(1-u(a,b))**3
 const keys=(...v)=>{let n=v[1];for(let i=2;i<v.length;i+=2)n+=(v[i+1]-v[i-1])*u(v[i-2],v[i]);return n}
 const pop=(a,b)=>{let t=u(a,b)-1;return 1+2.5*t*t*t+1.5*t*t}
 function headline(s,y,w,h,start,end){
  const total=[...s].reduce((v,c)=>v+weight(c),0)
  function weight(c){return c===' '?0.48:'IJL'.includes(c)?.61:'MW'.includes(c)?1.35:1}
  let x=360-w/2
  return all(s.length,i=>{let width=w*weight(s[i])/total;x+=width
   let t=start+(end-start-10)*i/Math.max(1,s.length-1)
   return s[i]===' '?'':group('letter-'+i,x-width/2,y,pop(t,t+10),label(s[i],0,width*.92,h))})
 }
 const under=(s,y,t)=>group('italic',360,y,pop(t,t+16),label(s,0,Math.min(490,s.length*23),45,ink,true))
 function hook(){
  const [art,q,title]=P.hook
  let r=keys(0,0,6,23,12,75,18,156,24,205,30,245,36,265,42,262)
  return circle(360,570,r)+photo(art,360,keys(0,-310,18,46,30,366,42,500,50,486,60,500),435,441,8*Math.cos(f*.205)*(1-u(40,112)))+
  under(q,806,17)+group('hook-title',360,994,keys(35,0,42,.19,50,.8,60,1.09,75,.99,90,1),label(title,0,495,title.length>10?109:144))
 }
 function dial(){
  let [q,title,accent]=P.dial
  let angle=keys(180,210,240,300,300,360)
  const d=photo('dial',0,27,358,358)+group('needle',0,0,1,path('M-9 20L0 -102L9 20Z')+circle(0,0,14,ink),angle)
  return circle(360,420,185+14*u(160,320))+group('gauge',298,423,1,d)+
   group('badge',530,519,pop(177,195),photo(P.badge||['drop','smile','jar','bottle'][index],0,0,175,192),-10)+
   under(q,705,167)+headline(title,867,Math.min(515,title.length*86),127,170,198)+
   clip('roll',path('M30 889H690V1055H30Z'),group('accent',360,1016+128*(1-out(181,218)),pop(180,228),label(accent,0,Math.min(504,accent.length*63),accent.length>8?86:111,orange)))
 }
 function message(){
  let [art,title,q]=P.push
  return under(P.number??((index+1)+'.'),551,386)+headline(title,723,524,115,389,409)+under(q,812,397)+
   path('M84 766L188 691L124 749Q380 621 632 598','none',ink,8,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-u(399,426)}"`)
 }
 function swipe(){
  let x=360-745*u(378,400)**1.7
  return photo(P.push[0],x,keys(330,1580,336,1210,342,1035,348,975,360,727,366,705,378,727),432,578,-9-13*u(378,398))+
  photo('hand',keys(356,976,366,594,378,590,391,321,407,970),653,203,401,-87)
 }
 function fold(){
  const [art,q,title]=P.fold
  let r=221*pop(515,540),alpha=keys(524,0,552,.83,564,.23,576,0,600,.83)
  return circle(360,441,r)+clip('beam',circle(360,441,r),path('M315 335L725 453L458 784Z','url(#ray)','none',0,'opacity="'+alpha+'"'))+
  photo(art,307,-235+699*out(512,535),382,435,-6)+under(q,752,522)+headline(title,890,537,102,521,546)
 }
 function recap(){
  const [art,words]=P.recap
  return group('recap',360,534,pop(700,724),circle(0,0,233)+photo(art,0,-25,475,455,-8+4*Math.cos(f*.22)*(1-u(720,770))))+
  all(3,i=>group('check',185+i*175,808,1,path('M-45 -8L-14 27L44 -34','none',orange,17,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-u(710+i*14,722+i*14)}"`))+
  group('word',185+i*175,981+365*(1-out(702+i*8,716+i*8)),1,label(words[i],0,Math.min(146,words[i].length*32),words[i].length>7?45:59)+(i<2?circle(88,-24,8,ink):'')))
 }
 function closing(){
  let count=Math.floor(1+u(815,864)*(P.closing.join('').length-1))
  return circle(358,630,keys(834,0,835,221,840,260,855,305),'#684333')+circle(358,630,keys(809,0,810,20,816,100,822,157,834,225))+
   P.closing.map((s,i)=>{let width=Math.min(i?396:331,s.length*39)
    let n=Math.min(s.length,Math.max(0,count));count-=s.length
    return f<815||!n?'':`<text x="${358-width/2}" y="${585+78*i}" fill="white" font-family="Arial" font-weight="bold" font-size="71" textLength="${width*n/s.length}" lengthAdjust="spacingAndGlyphs">${safe(s.slice(0,n))}</text>`
   }).join('')+photo(P.pointer||'hand',405,1480-710*out(825,855),175,314,-12)
 }
 let content
 if(j===0)content=sheet()+layerGroup(index,0,hook())
 if(j===1){
  let dx=keys(140,0,144,22,150,105,156,280,166,653,180,720)
  content=sheet(-0,-dx*.2)+'<filter id="speed" x="-100%" width="300%"><feGaussianBlur stdDeviation="'+keys(144,0,156,9,166,3,180,0)+' 0"/></filter><g filter="url(#speed)">'+(f<166?group('outgoing',-dx,0,1,layerGroup(index,0,hook())):'')+group('incoming',720-dx,0,1,layerGroup(index,1,dial()))+'</g>'
 }
 if(j===2){
  const r=keys(322,0,330,100,336,338,342,525,361,830),hole=keys(327,0,330,18,336,135,342,285,348,525,361,820)
  content=(f<362?sheet()+layerGroup(index,1,dial())+circle(360,630,r)+clip('opening',circle(360,630,hole),sheet()):sheet())+layerGroup(index,2,message())+(f<408?layerGroup(index,2,swipe()).replace('<g ','<g data-partial '):'')
 }
 if(j===3){
  const edge=tear(keys(506,730,510,805,521,1030,530,1370,540,1850),-.71)
  const foldX=keys(506,-340,510,-112,521,300,530,760,540,1020)
  const mask='M-400 -200H'+(foldX-120)+'l980 1600H-400Z'
  const wave=edge+'V-300H-100Z'
  content=f>=540?sheet()+layerGroup(index,3,fold()):sheet()+layerGroup(index,2,message())+clip('curl',mask,clip('paper',wave,sheet()+layerGroup(index,3,fold()))+path(edge,'none','#fff9',14))+path('M'+(foldX)+' 0l-140 0 500 590Z','url(#ray)')
 }
 if(j===4){
  const b=keys(690,0,696,92,702,348,712,1100),edge=tear(884+b,-.68)
  const stripe=edge+'L840 '+(313-b)+'L-100 '+(952-b)+'Z'
  content=f>=712?sheet()+layerGroup(index,4,recap()):sheet()+layerGroup(index,3,fold())+clip('rip',stripe,sheet()+layerGroup(index,4,recap()))+path(stripe,'none','#fff9',16)
 }
 if(j===5){
  const edge=tear(keys(785,-261,798,228,810,884,824,1320),.36)
  content=f>=824?sheet(true)+layerGroup(index,5,closing()):sheet()+layerGroup(index,4,recap())+clip('dark',edge+'V-400H-100Z',sheet(true)+layerGroup(index,5,closing()))+path(edge,'none','#eee9dd',18)
 }
 if(index>0&&j===0&&f<15){
  P=passages[index-1];const edge=tear(1350-1800*out(0,15),.34)
  content+=clip('return',edge+'V-800H-100Z',sheet(true)+layerGroup(index-1,5,circle(358,630,305,'#684333')+circle(358,630,225)+P.closing.map((s,i)=>'<text x="358" text-anchor="middle" y="'+(585+i*78)+'" font-family="Arial" font-size="71" font-weight="bold" fill="white" textLength="'+Math.min(i?396:331,s.length*39)+'" lengthAdjust="spacingAndGlyphs">'+safe(s)+'</text>').join('')+photo(P.pointer||'hand',405,770,175,314,-12)))+path(edge,'none','#eee9dd',18)
 }
 stage.innerHTML=defs+content
 paintLayers(seconds)
}
