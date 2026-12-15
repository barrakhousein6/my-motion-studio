(()=>{
const $=id=>document.getElementById(id),keys=['hook','dial','push','fold','recap','closing']
const titles=['Hook','Dial','Swipe','Fold','Recap','Closing']
const names=['face','drop','belly','scope','dial','smile','brain','jar','bottle','hand']
const labels=[['Prompt','Headline'],['Prompt','Headline','Accent'],['Headline','Caption'],['Caption','Headline'],['First word','Second word','Third word'],['First line','Second line']]
const defaults=structuredClone(passages),initial=Object.fromEntries(['orange','ink','paper'].map(k=>[k,getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim()]))
let palette={...initial},scene=-1,t=1.4,stack=[],raf
const storage='kolaj-'+JSON.stringify(defaults)+JSON.stringify(initial)
const snapshot=()=>JSON.stringify([passages,palette])
function restore(value){const [rows,colors]=JSON.parse(value);passages.splice(0,4,...rows);palette=colors;scene=-1}
try{let old=localStorage.getItem(storage);if(old)restore(old)}catch{}
function before(){if(stack.at(-1)!==snapshot())stack.push(snapshot());if(stack.length>100)stack.shift();$('undo').disabled=false}
function save(){try{localStorage.setItem(storage,snapshot());$('status').textContent='Saved locally'}catch{$('status').textContent='Download to save'}}
function art(p,j){return j===1?p.badge||['drop','smile','jar','bottle'][passages.indexOf(p)]:j===5?p.pointer||'hand':p[keys[j]][0]}
function fields(p,j){const a=p[keys[j]];return j===4?a[1]:a}
function bounds(n){return passages[Math.floor(n/6)].times.slice(n%6,n%6+2)}
function go(n){const [a,b]=bounds(n);seek(a+(b-a)*[.65,.63,.83,.64,.84,.86][n%6])}
function strip(){
 const bar=$('strip');bar.replaceChildren()
 for(let n=0;n<24;n++){
  const [a,b]=bounds(n)
  const button=document.createElement('button')
  button.style.flex=(b-a)+' 1 0';button.title=(n+1)+' · '+titles[n%6]+' · '+a.toFixed(2)+' s'
  button.setAttribute('aria-label',button.title);button.className=n===scene?'current':''
  button.onclick=()=>go(n);bar.append(button)
 }
}
function storyboard(){
 strip()
 let ch=Math.floor(scene/6),p=passages[ch];$('chapter').selectedIndex=ch
 $('scenes').replaceChildren()
 keys.forEach((k,j)=>{
 const n=ch*6+j,b=document.createElement('button'),[a,end]=bounds(n)
 b.innerHTML='<img alt=""><b></b><small></small>';const thumb=layerConfig(n).art?.src||art(p,j);b.querySelector('img').src=media[thumb]?.data||'assets/'+thumb+'.png'
 b.querySelector('b').textContent=titles[j];b.querySelector('small').textContent=a.toFixed(2)+' – '+end.toFixed(2)
 b.classList.toggle('active',n===scene);b.onclick=()=>go(n);$('scenes').append(b)
 })
}
function colors(){
 $('colors').replaceChildren()
 for(const key in palette){
 let l=document.createElement('label'),el=document.createElement('input')
 l.textContent=key==='orange'?'Accent':key==='ink'?'Ink':'Paper';el.type='color';el.value=palette[key]
 const paint=()=>document.documentElement.style.setProperty('--'+key,palette[key]);paint()
 el.onpointerdown=()=>{voice.pause();before()};el.oninput=()=>{palette[key]=el.value;paint();save()}
 l.append(el);$('colors').append(l)
 }
}
let selected='t1',activeTab='Layer',drag=null
const db=new Promise(resolve=>{
 try{
 const req=indexedDB.open('kolaj-media',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('files')
 req.onsuccess=()=>resolve(req.result)
 req.onerror=()=>resolve(null)
 }catch{resolve(null)}
})
async function storeMedia(id,item){
 const conn=await db
 if(!conn)return false
 return new Promise(resolve=>{
 const tr=conn.transaction('files','readwrite')
 tr.objectStore('files').put(item,id)
 tr.oncomplete=()=>resolve(true);tr.onabort=()=>resolve(false)
 })
}
function referenced(){
 const text=JSON.stringify(passages)
 return Object.fromEntries(Object.entries(media).filter(([key])=>text.includes(key)))
}
async function recoverMedia(){
 const conn=await db
 if(!conn)return
 const ids=[...new Set(snapshot().match(/User[a-z0-9]{12,}/g)||[])]
 await Promise.all(ids.filter(k=>!media[k]).map(k=>new Promise(resolve=>{
 const r=conn.transaction('files').objectStore('files').get(k)
 r.onsuccess=()=>{if(r.result)media[k]=r.result;resolve()};r.onerror=()=>resolve()
 })))
 await loadFonts()
}
function config(n=scene){
 const p=passages[Math.floor(n/6)]
 p.layers??={}
 return p.layers[n%6]??={}
}
function layer(id=selected){return config()[id]??={}}
function update(){render(t);save()}
function node(tag,txt,parent,cls){
 const el=document.createElement(tag);if(txt!=null)el.textContent=txt
 if(cls)el.className=cls;parent.append(el);return el
}
function btn(parent,name,fn,cls){const el=node('button',name,parent,cls);el.onclick=()=>{voice.pause();fn()};return el}
function select(parent,title,entries,value,fn){
 const l=node('label',title,parent),el=node('select',null,l)
 for(const [key,name] of entries)el.add(new Option(name,key))
 el.value=value;el.onfocus=()=>voice.pause();el.onchange=()=>fn(el.value);return el
}
function input(parent,title,value,fn,kind='text',min,max,step=1){
 const el=node('input',null,node('label',title,parent))
 el.type=kind;el.value=value
 if(min!=null){el.min=min;el.max=max;el.step=step}
 el.onfocus=()=>{voice.pause();before()}
 el.oninput=()=>{if(kind==='number'&&(el.value===''||!el.validity.valid))return;fn(kind==='number'?+el.value:el.value);update()}
 return el
}
function newExtra(isPic){
 before();selected='extra'+Date.now()
 config()[selected]=isPic?{src:'bottle'}:{text:'New text'}
 activeTab='Layer';panel();update()
}
function choose(key){selected=key;activeTab='Layer';panel();document.querySelector('aside').scrollTop=0}
function panel(){
 storyboard()
 const n=scene,j=n%6,ch=Math.floor(n/6),p=passages[ch],a=fields(p,j),cfg=layerConfig(n)
 const box=$('fields');box.replaceChildren()
 $('sceneName').textContent='Scene '+(n+1)+'  /  '+titles[j]
 const tabs=node('div',null,box,'tabs')
 for(const name of ['Layer','Timing','Project'])btn(tabs,name,()=>{activeTab=name;panel()},activeTab===name?'chosen':'')
 $('project').hidden=activeTab!=='Project'
 if(activeTab==='Project'){
  node('p','These colors apply to every scene. A layer color overrides the project palette.',box)
  return
 }
 const [start,end]=bounds(n)
 if(activeTab==='Timing'){
  function boundary(pos,title){
   const current=pos===24?3665/60:bounds(pos)[0]
   const field=node('input',null,node('label',title+' (seconds)',box))
   field.type='number';field.step='0.001';field.value=current.toFixed(3);field.disabled=!pos||pos===24
   if(field.disabled)return
   field.min=(bounds(pos-1)[0]+.5).toFixed(3);field.max=(bounds(pos)[1]-.5).toFixed(3)
   field.onfocus=()=>voice.pause()
   field.onchange=()=>{
    if(!field.value||!field.checkValidity()){field.value=current.toFixed(3);return}
    before()
    const i=Math.floor(pos/6),k=pos%6
    passages[i].times[k]=+field.value
    if(!k)passages[i-1].times[6]=+field.value
    save();go(n);panel()
   }
  }
  boundary(n,'Scene start');boundary(n+1,'Scene end')
  node('p','Duration '+(end-start).toFixed(3)+' s. Moving a boundary also adjusts the adjacent scene. Audio stays in place.',box)
  select(box,'Motion curve',['Original','Smooth','Fast start','Slow start'].map(x=>[x,x]),cfg.curve||'Original',v=>{before();config().curve=v;update()})
  btn(box,'Play this scene',()=>{seek(start);stopAt=end;voice.play()})
  node('p','Select a layer to set its own visibility window. Use the frame buttons below the canvas for precise positioning.',box)
  return
 }
 const extras=Object.keys(cfg).filter(k=>k.startsWith('extra'))
 let options=labels[j].map((s,i)=>['t'+i,s])
 if(j===2)options.push(['number','Step number'])
 options.push(['art',j===1?'Dial badge':j===5?'Pointer':'Main image'])
 if([1,2].includes(j))options.push(['second',j===1?'Gauge':'Swipe hand'])
 extras.forEach((id,i)=>options.push([id,(cfg[id].src?'Photo ':'Text ')+(i+1)]))
 if(!options.some(([key])=>key===selected))selected='t0'
 const row=node('div',null,box,'picker')
 select(row,'Selected layer',options,selected,key=>{choose(key);if(j===2&&['art','second'].includes(key))seek(start+(end-start)*.25)})
 const add=node('div',null,box,'pair')
 btn(add,'+ Text',()=>newExtra(false));btn(add,'+ Photo',()=>newExtra(true))
 const key=selected,custom=extras.includes(key),obj=cfg[key]||{}
 const isImage=key==='art'||key==='second'||custom&&obj.src
 function assign(k,v){before();layer(key)[k]=v;update()}
 function prop(parent,label,k,value,min,max,step){
  const el=input(parent,label,obj[k]??value,v=>layer(key)[k]=v,'number',min,max,step)
  el.dataset.prop=k
 }
 function upload(kind){
  const picker=node('input',null,box);picker.type='file';picker.hidden=true
  picker.accept=kind==='font'?'.woff2,.woff,.ttf,.otf':'image/png,image/jpeg,image/webp,image/avif'
  btn(box,kind==='font'?'↑ Upload font':'↑ Upload photo or artwork',()=>picker.click(),'upload')
  picker.onchange=async()=>{
   const file=picker.files[0];if(!file)return
   try{
    const id='User'+crypto.randomUUID().replaceAll('-','')
    let data
    if(kind==='font'){
     if(file.size>10000000)throw Error('Choose a font under 10 MB.')
     await new FontFace(id,await file.arrayBuffer()).load()
     data=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})
     data='data:application/octet-stream;base64,'+data.split(',')[1]
    }else{
     const im=await createImageBitmap(file),canvas=document.createElement('canvas'),ratio=Math.min(1,1800/Math.max(im.width,im.height))
     canvas.width=Math.max(1,Math.round(im.width*ratio));canvas.height=Math.max(1,Math.round(im.height*ratio))
     canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);im.close()
     data=canvas.toDataURL('image/webp',.94)
    }
    const item=media[id]={kind,name:file.name,data}
    const ok=await storeMedia(id,item);await loadFonts()
    before();(config(n)[key]??={})[kind==='font'?'font':'src']=id
    panel();update()
    if(!ok)$('status').textContent='Download to keep uploads'
   }catch(err){alert('Unable to read this file. '+err.message)}
  }
 }
 const library=kind=>Object.entries(media).filter(([id,m])=>m.kind===kind).map(([id,m])=>[id,m.name])
 if(isImage){
  const src=obj.src||(key==='second'?(j===1?'dial':'hand'):art(p,j))
  const tray=node('div',null,box,'tray')
  for(const [id,name] of [...names.map(id=>[id,id]),...library('image')]){
   const b=btn(tray,'',()=>{assign('src',id);panel()},id===src?'picked':'')
   b.title=name;const img=node('img',null,b);img.src=media[id]?.data||'assets/'+id+'.png';img.alt=name
  }
  upload('image')
  btn(box,obj.mono?'Restore color':'Grayscale',()=>{assign('mono',!obj.mono);panel()})
 }else{
  const idx=Number(key.slice(1))+([0,2,3].includes(j)?1:0)
  const value=custom?obj.text:key==='number'?p.number??(ch+1)+'.':a[idx]
  input(box,'Text',value,v=>{if(custom)layer(key).text=v;else if(key==='number')p.number=v;else a[idx]=v})
  select(box,'Typeface',[['','Original'],['Poster','Anton'],...['Arial','Georgia','Verdana','Times New Roman','Courier New','Trebuchet MS','monospace'].map(f=>[f,f]),...library('font')],obj.font||'',v=>assign('font',v))
  upload('font')
  const pair=node('div',null,box,'pair')
  select(pair,'Weight',[['','Original'],['400','Regular'],['700','Bold'],['900','Black']],obj.weight||'',v=>assign('weight',v))
  select(pair,'Style',[['','Original'],['normal','Upright'],['italic','Italic']],obj.slant||'',v=>assign('slant',v))
  input(pair,'Text color',obj.fill||(j===5?'#ffffff':j===1&&key==='t2'?palette.orange:palette.ink),v=>layer(key).fill=v,'color')
  prop(pair,'Stroke px','stroke',0,0,20,.5)
  prop(pair,'Tracking px','spacing',0,-20,50,.5)
  btn(pair,'Apply font to all',()=>{
   before()
   for(let i=0;i<24;i++)for(const id of [...labels[i%6].map((_,k)=>'t'+k),...(i%6===2?['number']:[]),...Object.keys(layerConfig(i)).filter(k=>k.startsWith('extra')&&!layerConfig(i)[k].src)]){
    let target=config(i)[id]??={}
    for(let k of ['font','weight','slant'])target[k]=obj[k]||''
   }
   update()
  })
 }
 node('h3','Transform',box)
 const transforms=node('div',null,box,'pair')
 prop(transforms,isImage?'Scale %':'Font size %','size',100,1,500,1)
 prop(transforms,'Rotation °','angle',0,-360,360,1)
 prop(transforms,'X offset','x',0,-2000,2000,1);prop(transforms,'Y offset','y',0,-2000,2000,1)
 prop(transforms,'Opacity %','opacity',100,0,100,1)
 btn(transforms,obj.hide?'Show layer':'Hide layer',()=>{assign('hide',!obj.hide);panel()})
 node('h3','Visibility · scene seconds',box)
 const times=node('div',null,box,'pair')
 prop(times,'In','in',0,0,61,.001);prop(times,'Out','out',0,0,61,.001)
 node('p','Zero keeps the original timing. Drag a visible layer on the canvas to reposition it.',box)
 btn(box,custom?'Remove layer':'Reset layer',()=>{before();delete config()[key];panel();update()})
}
let stopAt=Infinity
stage.addEventListener('pointerdown',e=>{
 const target=e.target.closest('[data-edit]')
 if(!target||+target.closest('[data-shot]').dataset.shot!==scene)return
 voice.pause();e.preventDefault();stage.setPointerCapture(e.pointerId)
 const id=target.dataset.edit;choose(id)
 const o=layerConfig(scene)[id]||{}
 drag={id,x:e.clientX,y:e.clientY,ox:o.x||0,oy:o.y||0,started:false}
})
stage.addEventListener('pointermove',e=>{
 if(!drag)return
 if(!drag.started){before();drag.started=true}
 const k=720/stage.getBoundingClientRect().width,obj=layer(drag.id)
 obj.x=Math.round(drag.ox+(e.clientX-drag.x)*k);obj.y=Math.round(drag.oy+(e.clientY-drag.y)*k)
 for(const name of ['x','y'])document.querySelector('[data-prop="'+name+'"]').value=obj[name]
 render(t)
})
stage.onlostpointercapture=()=>{if(drag?.started)save();drag=null}
$('prev').onclick=()=>seek(t-1/60);$('next').onclick=()=>seek(t+1/60)
function show(v){
 t=Math.max(0,Math.min(61.074,v))
 let ch=passages.findLastIndex(p=>t>=p.times[0]),n=ch*6+Math.min(5,passages[ch].times.findLastIndex(s=>s<=t))
 if(scene!==n){scene=n;selected=n%6===2?'t0':'t1';panel()}
 render(t);$('scrub').value=t;document.querySelector('output').value=t.toFixed(2)+' / 61.07'
}
function seek(v){stopAt=Infinity;voice.pause();show(v);voice.currentTime=t}
function toggle(){if(voice.paused){if(voice.ended||t>=61.07)seek(0);voice.play()}else voice.pause()}
function tick(){if(voice.paused)return;if(voice.currentTime>=stopAt){seek(stopAt-.001);return}show(voice.currentTime);raf=requestAnimationFrame(tick)}
voice.onplay=()=>{$('play').textContent='Pause';tick()}
voice.onpause=()=>{cancelAnimationFrame(raf);$('play').textContent='▶ Play'}
$('play').onclick=toggle
$('start').onclick=()=>seek(0)
$('scrub').oninput=e=>seek(+e.target.value)
$('mute').onclick=()=>{voice.muted=!voice.muted;$('mute').textContent=voice.muted?'Unmute':'Mute'}
;['Muka','Fokus','Gabungan','Harga'].forEach((s,i)=>$('chapter').add(new Option('0'+(i+1)+'   /   '+s,i)))
$('chapter').onchange=e=>go(+e.target.value*6)
$('undo').disabled=true
$('undo').onclick=()=>{while(stack.length&&stack.at(-1)===snapshot())stack.pop();if(stack.length){restore(stack.pop());colors();seek(t);save();$('undo').disabled=!stack.length}}
$('reset').onclick=()=>{before();restore(JSON.stringify([defaults,initial]));colors();seek(1.4);save()}
onkeydown=e=>{if(e.target.closest('input,select,button'))return;if(e.code==='Space'){e.preventDefault();toggle()}if(e.key==='ArrowLeft'||e.key==='ArrowRight')seek(t+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?1/60:1))}
$('docs').onclick=$('download').onclick=async(event)=>{
 voice.pause()
 try{
 const files=fflate.unzipSync(Uint8Array.from(atob(window.zipBase),c=>c.charCodeAt(0)))
 files['media.js']=fflate.strToU8('window.projectMedia='+JSON.stringify(referenced()))
 files['copy.js']=fflate.strToU8('const passages = '+JSON.stringify(passages,null,2)+'\n')
 files['style.css']=fflate.strToU8(fflate.strFromU8(files['style.css']).replace(/--(orange|ink|paper):#[0-9a-f]+/gi,(_,k)=>'--'+k+':'+palette[k]))
 for(const [name,body] of Object.entries(projectDocs(passages,palette)))files[name]=fflate.strToU8(body)
 if(event.currentTarget.id==='docs'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync({'MOTION.md':files['MOTION.md'],'DESIGN.md':files['DESIGN.md']})],{type:'application/zip'}));a.download='Infinity-Markdown.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return}
 const bytes=fflate.zipSync(files,{level:1})
 let chunks=[];for(let i=0;i<bytes.length;i+=24576)chunks.push(btoa(String.fromCharCode(...bytes.subarray(i,i+24576))))
 files['pack.js']=fflate.strToU8('window.zipBase="'+chunks.join('')+'"')
 let link=document.createElement('a');link.download='Infinity-Kolaj.zip';link.href=URL.createObjectURL(new Blob([fflate.zipSync(files,{level:1})],{type:'application/zip'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch(e){$('status').textContent='Download failed';console.error(e)}
}
colors();Promise.all([window.ready,recoverMedia()]).then(async()=>{if(location.protocol!=='file:'){const audio=await (await fetch('assets/voice.mp3')).blob();voice.src=URL.createObjectURL(audio)}if(!voice.readyState)await new Promise(resolve=>voice.addEventListener('loadedmetadata',resolve,{once:true}));seek(t)})
})()
