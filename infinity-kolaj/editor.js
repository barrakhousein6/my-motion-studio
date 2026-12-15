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
function before(){stack.push(snapshot());if(stack.length>100)stack.shift();$('undo').disabled=false}
function save(){try{localStorage.setItem(storage,snapshot());$('status').textContent='Saved locally'}catch{$('status').textContent='Download to save'}}
function art(p,j){return j===1?p.badge||['drop','smile','jar','bottle'][passages.indexOf(p)]:j===5?p.pointer||'hand':p[keys[j]][0]}
function fields(p,j){const a=p[keys[j]];return j===4?a[1]:a}
function bounds(n){return passages[Math.floor(n/6)].times.slice(n%6,n%6+2)}
function go(n){const [a,b]=bounds(n);seek(a+(b-a)*[.65,.63,.83,.64,.84,.86][n%6])}
function storyboard(){
 let ch=Math.floor(scene/6),p=passages[ch];$('chapter').selectedIndex=ch
 $('scenes').replaceChildren()
 keys.forEach((k,j)=>{
 const n=ch*6+j,b=document.createElement('button'),[a,end]=bounds(n)
 b.innerHTML='<img alt=""><b></b><small></small>';b.querySelector('img').src='assets/'+art(p,j)+'.png'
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
function panel(){
 storyboard()
 const n=scene,j=n%6,ch=Math.floor(n/6),p=passages[ch],a=fields(p,j)
 $('sceneName').textContent='Scene '+(n+1)+' / '+titles[j];$('fields').replaceChildren()
 function field(title,el){
 let l=document.createElement('label');l.textContent=title;l.append(el);$('fields').append(l)
 el.onfocus=()=>{voice.pause();before()}
 }
 labels[j].forEach((name,i)=>{
 let el=document.createElement('input'),idx=i+([0,2,3].includes(j)?1:0)
 el.value=a[idx];el.maxLength=40
 field(name,el)
 el.oninput=()=>{a[idx]=el.value;render(t);save()}
 })
 const choose=document.createElement('select')
 names.forEach(k=>choose.add(new Option(k[0].toUpperCase()+k.slice(1),k)))
 choose.value=art(p,j);field(j===1?'Dial badge':'Artwork',choose)
 choose.onchange=()=>{
 if(j===1)p.badge=choose.value
 else if(j===5)p.pointer=choose.value
 else p[keys[j]][0]=choose.value
 render(t);storyboard();save()
 }
 const end=document.createElement('input');end.type='number';end.step='.001';end.value=p.times[j+1].toFixed(3)
 end.min=(p.times[j]+.5).toFixed(3);end.max=n<23?(bounds(n+1)[1]-.5).toFixed(3):end.value
 end.disabled=n===23;field('End time (seconds)',end)
 end.onchange=()=>{
 if(!end.value||!end.checkValidity()){end.value=p.times[j+1].toFixed(3);return}
 p.times[j+1]=+end.value;if(j===5)passages[ch+1].times[0]=+end.value
 save();go(n);storyboard()
 }
}
function show(v){
 t=Math.max(0,Math.min(61.074,v))
 let ch=passages.findLastIndex(p=>t>=p.times[0]),n=ch*6+Math.min(5,passages[ch].times.findLastIndex(s=>s<=t))
 if(scene!==n){scene=n;panel()}
 render(t);$('scrub').value=t;document.querySelector('output').value=t.toFixed(2)+' / 61.07'
}
function seek(v){voice.pause();show(v);voice.currentTime=t}
function toggle(){if(voice.paused){if(voice.ended||t>=61.07)seek(0);voice.play()}else voice.pause()}
function tick(){if(voice.paused)return;show(voice.currentTime);raf=requestAnimationFrame(tick)}
voice.onplay=()=>{$('play').textContent='Pause';tick()}
voice.onpause=()=>{cancelAnimationFrame(raf);$('play').textContent='▶ Play'}
$('play').onclick=document.querySelector('main').onclick=toggle
$('start').onclick=()=>seek(0)
$('scrub').oninput=e=>seek(+e.target.value)
$('mute').onclick=()=>{voice.muted=!voice.muted;$('mute').textContent=voice.muted?'Unmute':'Mute'}
;['Muka','Fokus','Gabungan','Harga'].forEach((s,i)=>$('chapter').add(new Option('0'+(i+1)+'   /   '+s,i)))
$('chapter').onchange=e=>go(+e.target.value*6)
$('undo').disabled=true
$('undo').onclick=()=>{if(stack.length){restore(stack.pop());colors();seek(t);save();$('undo').disabled=!stack.length}}
$('reset').onclick=()=>{before();restore(JSON.stringify([defaults,initial]));colors();seek(1.4);save()}
onkeydown=e=>{if(e.target.closest('input,select,button'))return;if(e.code==='Space'){e.preventDefault();toggle()}if(e.key==='ArrowLeft'||e.key==='ArrowRight')seek(t+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?1/60:1))}
$('docs').onclick=$('download').onclick=async(event)=>{
 voice.pause()
 try{
 const files=fflate.unzipSync(Uint8Array.from(atob(window.zipBase),c=>c.charCodeAt(0)))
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
colors();window.ready.then(async()=>{if(location.protocol!=='file:'){const audio=await (await fetch('assets/voice.mp3')).blob();voice.src=URL.createObjectURL(audio)}if(!voice.readyState)await new Promise(resolve=>voice.addEventListener('loadedmetadata',resolve,{once:true}));seek(t)})
})()
