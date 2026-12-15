// Each scene stores sparse overrides. The animation retains its native transform.
const layerNames=['hook','dial','push','fold','recap','closing']
const media=window.projectMedia||{}
const usingFonts=new Map()
function loadFonts(){
 return Promise.all(Object.entries(media).filter(([id,m])=>m.kind==='font').map(([id,m])=>{
  if(!usingFonts.has(id)){
   const face=new FontFace(id,'url('+m.data+')')
   document.fonts.add(face);usingFonts.set(id,face.load().catch(()=>null))
  }
  return usingFonts.get(id)
 }))
}
function layerGroup(ch,j,html){
 return '<g data-shot="'+(ch*6+j)+'">'+html+'</g>'
}
function layerConfig(n){
 const p=passages[Math.floor(n/6)]
 return p.layers?.[n%6]||{}
}
function animationTime(n,v){
 const curve=layerConfig(n).curve
 return curve==='Smooth'?v*v*(3-2*v):curve==='Fast start'?1-(1-v)**2:curve==='Slow start'?v*v:v
}
function svgNode(tag){return document.createElementNS('http://www.w3.org/2000/svg',tag)}
function paintLayers(seconds){
 for(const shot of stage.querySelectorAll('[data-shot]')){
  const n=+shot.dataset.shot,j=n%6,cfg=layerConfig(n),p=passages[Math.floor(n/6)]
  const time=seconds-p.times[j]
  function style(key,nodes){
   nodes=[...nodes].filter(Boolean)
   if(!nodes.length)return
   const cfgLayer=cfg[key]||{},el=svgNode('g')
   nodes[0].before(el);el.append(...nodes);el.dataset.edit=key
   const x=cfgLayer.x||0,y=cfgLayer.y||0,angle=cfgLayer.angle||0,scale=(cfgLayer.size??100)/100
   el.style.transformBox='fill-box';el.style.transformOrigin='center'
   el.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+scale+')'
   el.style.opacity=(cfgLayer.opacity??100)/100
   if(cfgLayer.hide||time<(cfgLayer.in||0)&&cfgLayer.in>0||cfgLayer.out>0&&time>=cfgLayer.out)el.style.visibility='hidden'
   for(const txt of el.querySelectorAll('text')){
    if(cfgLayer.font)txt.style.fontFamily=cfgLayer.font
    if(cfgLayer.fill)txt.style.fill=cfgLayer.fill
    if(cfgLayer.weight)txt.style.fontWeight=cfgLayer.weight
    if(cfgLayer.slant)txt.style.fontStyle=cfgLayer.slant
    if(cfgLayer.spacing!=null)txt.style.letterSpacing=cfgLayer.spacing+'px'
    if(cfgLayer.stroke) {txt.style.stroke=cfgLayer.fill||'var(--ink)';txt.style.strokeWidth=cfgLayer.stroke}
   }
   if(cfgLayer.spacing && nodes.length>1){
    nodes.forEach((glyph,i)=>glyph.style.translate=(cfgLayer.spacing*(i-(nodes.length-1)/2))+'px 0')
   }
   if(cfgLayer.src){
    const img=el.querySelector('image')
    if(img)img.setAttribute('href',media[cfgLayer.src]?.data||'assets/'+cfgLayer.src+'.png')
   }
   if(cfgLayer.mono)el.style.filter='grayscale(1)'
  }
  const select=s=>shot.querySelector(s)
  const group=name=>select('[data-layer="'+name+'"]')
  const letters=shot.querySelectorAll('[data-layer^="letter-"]')
  const prompts=shot.querySelectorAll('[data-layer="italic"]')
  const photos=[...shot.querySelectorAll('image')].map(i=>i.parentNode)
  const texts=shot.querySelectorAll('text')
  if(j===0){style('t0',[prompts[0]]);style('t1',[group('hook-title')])}
  if(j===1){style('t0',[prompts[0]]);style('t1',letters);style('t2',[select('[clip-path="url(#roll)"]')])}
  if(j===2){style('t0',letters);style('t1',[prompts[1]]);style('number',[prompts[0]])}
  if(j===3){style('t0',[prompts[0]]);style('t1',letters)}
  if(j===4)shot.querySelectorAll('[data-layer="word"]').forEach((word,i)=>style('t'+i,[word.querySelector('text')]))
  if(j===5)texts.forEach((txt,i)=>style('t'+i,[txt]))
  if(j===1){style('art',[group('badge')]);style('second',[group('gauge')])}
  else {style('art',[photos[0]]);style('second',[photos[1]])}
  for(const key of Object.keys(cfg).filter(k=>k.startsWith('extra'))){
   if(shot.hasAttribute('data-partial'))continue
   const item=cfg[key],el=svgNode(item.src?'image':'text')
   if(item.src){
    el.setAttribute('width',360);el.setAttribute('height',400);el.setAttribute('x',180);el.setAttribute('y',440)
   }else{
    el.setAttribute('x',360);el.setAttribute('y',680);el.setAttribute('text-anchor','middle')
    el.setAttribute('font-size',76);el.setAttribute('font-family','Poster');el.setAttribute('fill','var(--ink)');el.textContent=item.text
   }
   shot.append(el);style(key,[el])
  }
 }
}
