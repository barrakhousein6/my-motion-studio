const stage=document.querySelector('#stage'),voice=document.querySelector('#voice')
const context=document.querySelector('#grain').getContext('2d')
const pixels=context.createImageData(720,1280)
let seed=22
for(let i=0;i<pixels.data.length;i+=4){
 seed=(seed*16807)%2147483647
 pixels.data.set([seed%256,seed%256,seed%256,255],i)
}
context.putImageData(pixels,0,0)
const clock={_value:0,get time(){return this._value},set time(v){this._value=v;render(v)}}
const timeline=gsap.timeline({paused:true}).to(clock,{time:3665/60,duration:3665/60,ease:'none'})
passages.forEach((p,i)=>p.times.slice(0,6).forEach((s,j)=>timeline.addLabel('part-'+(i+1)+'-'+['hook','dial','push','fold','recap','close'][j],s)))
window.__timelines={main:timeline}
const images=['face','drop','hand','belly','scope','dial','smile','brain','jar','bottle'].map(name=>{
 const im=new Image();im.src=window.pictures?.[name]||'assets/'+name+'.png';return im
})
window.ready=Promise.all([loadFonts(),document.fonts.load('140px Poster'),...images.map(i=>i.decode())]).then(()=>render(clock.time))
if(!window.isEditor && (location.hash==='#play'||location.protocol==='file:'&&top===window)){
 document.body.className='preview'
 document.body.insertAdjacentHTML('beforeend','<footer><input aria-label="Time" type="range" min="0" max="61.074" step="0.001"><div class="row"><button>Play</button><output></output><select aria-label="Chapter"><option value="0">01 · Muka</option><option value="14.934">02 · Fokus</option><option value="30.29">03 · Gabungan</option><option value="46.09">04 · Harga</option></select><a href="source.zip" download>ZIP ↓</a></div></footer>')
 if(!document.body.dataset.download)document.querySelector('footer a').remove()
 const bar=document.querySelector('input'),btn=document.querySelector('button'),part=document.querySelector('select'),read=document.querySelector('output')
 function show(t){timeline.time(t,false);bar.value=t;read.value=t.toFixed(1)+' / 61s';part.selectedIndex=passages.findLastIndex(p=>p.times[0]<=t)}
 function seek(t){voice.currentTime=Math.max(0,Math.min(61.07,t));show(voice.currentTime)}
 function play(){if(voice.paused)return;show(voice.currentTime);requestAnimationFrame(play)}
 function toggle(){if(voice.paused){if(voice.ended)seek(0);voice.play()}else voice.pause()}
 voice.onplay=()=>{btn.textContent='Pause';play()}
 voice.onpause=()=>{btn.textContent='Play';show(voice.currentTime)}
 document.querySelector("main").onclick=btn.onclick=toggle
 bar.oninput=()=>seek(+bar.value);part.onchange=()=>seek(+part.value)
 window.onkeydown=ev=>{
 if(ev.code==='Space'){ev.preventDefault();toggle()}
 if(ev.key.startsWith('Arrow')){ev.preventDefault();seek(voice.currentTime+(ev.key==='ArrowLeft'?-1:1)*(ev.shiftKey?1/60:1))}
 }
 window.ready.then(()=>{if(voice.paused){timeline.time(1,false);read.value="0.0 / 61s"}})
}
