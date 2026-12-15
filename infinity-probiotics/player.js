const ctx=document.getElementById('stage').getContext('2d')
const voice=document.getElementById('voice'),images={},clock={_t:0,get time(){return this._t},set time(v){this._t=v;show()}}
let loaded=false
const show=()=>{if(loaded)paint(ctx,images,clock.time)}
const timeline=gsap.timeline({paused:true})
timeline.to(clock,{time:duration,duration,ease:'none'})
cues.forEach(([start],i)=>timeline.addLabel('scene-'+(i+1),start))
window.__timelines={main:timeline}
window.ready=Promise.all([
 ...['shot0','shot1','shot2','late0'].map(async name=>{
 let img=new Image();images[name]=img;img.src=name+'.jpg';await img.decode()
 }),
 document.fonts.load('70px Ink550'),document.fonts.load('70px Ink850')
]).then(()=>{loaded=true;show()})
// Use the audio clock for local playback. Studio controls the paused timeline.
if(location.hash==='#play'||location.protocol==='file:'&&window===window.top){
 document.body.classList.add('preview')
 function draw(){timeline.time(voice.currentTime,false);if(!voice.paused)requestAnimationFrame(draw)}
 voice.onplay=draw;voice.onseeked=()=>timeline.time(voice.currentTime,false)
 const toggle=()=>voice.paused?voice.play():voice.pause()
 document.body.onclick=toggle
 window.onkeydown=e=>{
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')voice.currentTime=Math.max(0,Math.min(duration,voice.currentTime+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?1/60:1)))
 if(e.key==='Home')voice.currentTime=0
 }
}
