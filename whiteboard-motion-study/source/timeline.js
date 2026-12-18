/* Whiteboard motion study — data-first, deterministic 720×1280 timeline. */
(() => {
  'use strict';
  const W=720, H=1280, FPS=30, FRAMES=526;
  const ASSETS=window.MOTION_ASSETS || {
    atlas:'assets/sprite-atlas.webp', hand:'assets/marker-hand.webp'
  };
  const palette={boardTop:'#f3f5f7', boardBottom:'#e4e7ea', navy:'#06274d', navy2:'#082443', white:'#fff', red:'#e94836'};
  // [sx, sy, sw, sh] in original 1254px atlas; transparent edges stay intact.
  const sprites={
    kidneys:[20,31,294,264], medicine:[395,31,200,276],
    liver:[635,66,304,216], sugar:[950,38,280,270],
    brain:[13,340,301,273], sleep:[320,356,305,243],
    heart:[667,317,242,304], fastfood:[940,345,314,275],
    lungs:[20,632,279,300], friedfood:[315,680,311,225],
    bones:[637,652,295,272], cola:[974,636,239,299],
    phone:[65,952,215,298]
  };
  // scene item: artwork bbox, live text, navy tag rect; line timing & nib path.
  // Source-derived times/coordinates approximate except integer scene cuts.
  const scenes=[
    {name:'Kidneys & liver', start:0,end:151,initial:[88,728],items:[
      {id:'kidneys',label:'KIDNEYS',art:[37,54,312,253],tag:[71,313,245,54],draw:[24,36],line:[70,380,307,378]},
      {id:'medicine',label:'MEDICINE USE',art:[405,52,270,258],tag:[387,313,307,55],draw:[54,76],line:[390,380,660,377]},
      {id:'liver',label:'LIVER',art:[41,424,328,226],tag:[75,654,237,52],draw:[99,114],line:[75,724,307,719]},
      {id:'sugar',label:'ADDED SUGAR',art:[378,380,314,266],tag:[384,652,311,53],draw:[133,150],line:[386,724,610,718]}
    ]},
    {name:'Brain & heart',start:151,end:279,initial:[90,700],returnPose:[407,685],returnFrom:270,items:[
      {id:'brain',label:'BRAIN',art:[65,110,262,205],tag:[79,315,231,49],draw:[168,180],line:[79,378,304,376]},
      {id:'sleep',label:'LATE-NIGHT SCREEN TIME',art:[396,110,288,201],tag:[405,315,271,50],draw:[192,205],line:[406,378,655,376]},
      {id:'heart',label:'HEART',art:[106,382,172,234],tag:[79,613,232,50],draw:[220,234],line:[80,676,294,673]},
      {id:'fastfood',label:'FAST FOOD',art:[392,401,300,215],tag:[403,614,278,49],draw:[248,265],line:[407,676,630,673]}
    ]},
    {name:'Lungs & bones',start:279,end:439,initial:[88,731],returnPose:[360,922],returnFrom:411,items:[
      {id:'lungs',label:'LUNGS',art:[61,55,278,264],tag:[68,321,259,52],draw:[302,312],line:[67,388,317,384]},
      {id:'friedfood',label:'FRIED FOOD',art:[376,73,322,244],tag:[393,321,292,53],draw:[324,343],line:[395,388,674,383]},
      {id:'bones',label:'BONES',art:[61,384,281,249],tag:[69,638,258,51],draw:[368,384],line:[68,703,320,699]},
      {id:'cola',label:'COLA',art:[442,389,222,244],tag:[393,638,292,51],draw:[393,409],line:[395,703,640,700]}
    ]},
    {name:'Follow CTA',start:439,end:526,initial:[90,700],items:[
      {id:'phone',label:'TYPE YES AND FOLLOW FOR MORE',art:[128,105,470,469],tag:[58,579,605,69],draw:[460,486],line:[82,687,518,673]}
    ]}
  ];
  const canvas=document.getElementById('motionCanvas'), ctx=canvas.getContext('2d');
  const ui={
    play:document.getElementById('playButton'),range:document.getElementById('seek'),
    time:document.getElementById('timeReadout'),frame:document.getElementById('frameReadout'),
    scene:document.getElementById('sceneReadout'),progress:document.getElementById('progress'),
    speed:document.getElementById('speed'),loop:document.getElementById('loop'),
    scenes:document.querySelectorAll('[data-scene]'),status:document.getElementById('loadStatus')
  };
  const atlas=new Image(),hand=new Image();
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const lerp=(a,b,u)=>a+(b-a)*u;
  const smooth=u=>u*u*(3-2*u);
  const frameProgress=(f,a,b)=>clamp((f-a)/(b-a));
  const drawProgress=(f,item)=>{
    const u=frameProgress(f,...item.draw);
    return .88*u+.12*smooth(u);
  };
  const sceneAt=f=>scenes.find(s=>f>=s.start && f<s.end)||scenes[scenes.length-1];
  const linePoint=(item,u)=>{
    const [x0,y0,x1,y1]=item.line;
    const hump=item.id==='phone'?-9*Math.sin(Math.PI*u):1.35*Math.sin(u*Math.PI*2);
    return [lerp(x0,x1,u),lerp(y0,y1,u)+hump];
  };
  const fit=(box,crop)=> {
    const [x,y,w,h]=box,[,,sw,sh]=crop;
    const k=Math.min(w/sw,h/sh);
    return [x+(w-sw*k)/2,y+h-sh*k,sw*k,sh*k];
  };
  function roundRect(x,y,w,h,r) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
  }
  function board() {
    const gradient=ctx.createLinearGradient(0,0,110,H);
    gradient.addColorStop(0,palette.boardTop);gradient.addColorStop(.58,'#eceff1');gradient.addColorStop(1,palette.boardBottom);
    ctx.fillStyle='#bac1c6';ctx.fillRect(0,0,W,H);
    roundRect(4,4,W-8,H-8,13);ctx.fillStyle=gradient;ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,255,.72)';ctx.stroke();
    roundRect(1.5,1.5,W-3,H-3,12);ctx.strokeStyle='rgba(87,101,112,.23)';ctx.stroke();
  }
  function drawArt(item,f,index) {
    const p=drawProgress(f,item),focus=f>=item.draw[0]&&f<=item.draw[1]?Math.sin(p*Math.PI):0;
    const t=f/FPS, phase=index*1.31;
    const float=Math.sin(t*2.2+phase)*3.7;
    const rotation=(item.id==='phone'?1.2:.48)*Math.sin(t*2.1+phase)*Math.PI/180;
    const breathing=(item.id==='lungs'?.012:item.id==='heart'?.009:.005)*Math.sin(t*5+phase);
    const scale=1+.008*Math.sin(t*2.6+phase)+breathing+.045*focus;
    const [x,y,w,h]=fit(item.art,sprites[item.id]);
    ctx.save(); ctx.translate(x+w/2,y+h/2+float);ctx.rotate(rotation);ctx.scale(scale,scale);
    ctx.drawImage(atlas,...sprites[item.id],-w/2,-h/2,w,h);
    ctx.restore();
  }
  function tag(item,index) {
    const [x,y,w,h]=item.tag;
    const g=ctx.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,palette.navy);g.addColorStop(1,palette.navy2);
    roundRect(x,y,w,h,16);ctx.fillStyle=g;ctx.fill();
    let size=item.id==='phone'?48:39;
    ctx.font='700 '+size+'px Oswald, Arial Narrow, sans-serif';
    while(ctx.measureText(item.label).width>w-25&&size>19) {
      size--;ctx.font='700 '+size+'px Oswald, Arial Narrow, sans-serif';
    }
    ctx.fillStyle=palette.white;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(item.label,x+w/2,y+h/2+1);
  }
  function stroke(item,f) {
    if(f<=item.draw[0])return;
    const u=drawProgress(f,item);
    if(u<=0)return;
    const [x0,y0,x1,y1]=item.line;
    const g=ctx.createLinearGradient(x0,y0,x1,y1);
    g.addColorStop(0,'#e44735');g.addColorStop(1,'#f18e78');
    ctx.save();ctx.beginPath();
    const start=linePoint(item,0);ctx.moveTo(...start);
    const n=Math.max(2,Math.ceil(u*50));
    for(let j=1;j<=n;j++)ctx.lineTo(...linePoint(item,u*j/n));
    ctx.lineWidth=item.id==='phone'?5.2:3.8;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=g;ctx.stroke();ctx.restore();
  }
  function transfer(from,to,f,a,b) {
    const u=frameProgress(f,a,b),e=smooth(u);
    return {x:lerp(from[0],to[0],e),y:lerp(from[1],to[1],e)-28*Math.sin(Math.PI*u),angle:4*Math.sin(u*Math.PI),moving:u>0&&u<1};
  }
  function handPose(scene,f) {
    let last=scene.initial, lastFrame=scene.start+4;
    for(const item of scene.items) {
      const [a,b]=item.draw, start=linePoint(item,0),end=linePoint(item,1);
      if(f<a) {
        const arrival=Math.max(lastFrame+1,a-4);
        if(f<=lastFrame) return {x:last[0],y:last[1],angle:.35*Math.sin(f*.21),moving:false};
        if(f>=arrival) return {x:start[0],y:start[1],angle:.4*Math.sin(f*.2),moving:false};
        return transfer(last,start,f,lastFrame,arrival);
      }
      if(f<=b) {
        const u=drawProgress(f,item),point=linePoint(item,u);
        return {x:point[0],y:point[1],angle:1.2*Math.sin(u*Math.PI*2),moving:false};
      }
      last=end;lastFrame=b+2;
    }
    if(scene.returnPose && f>=scene.returnFrom) return transfer(last,scene.returnPose,f,scene.returnFrom,scene.end-7);
    return {x:last[0],y:last[1],angle:.42*Math.sin(f*.14),moving:false};
  }
  function paintHand(pose,f,alpha=1) {
    // Image is 1024×1536. Red nib tip at (16,31), scale anchor locked to path.
    const k=.585*(1+.006*Math.sin(f*.2));
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(pose.x,pose.y);ctx.rotate(pose.angle*Math.PI/180);ctx.scale(k,k);
    ctx.drawImage(hand,-16,-31,1024,1536);ctx.restore();
  }
  function accentRays(f) {
    // Two accent strokes extend the CTA silhouette. Subtle intentional pulse.
    const t=(f-439)/FPS, pulse=1+.055*Math.sin(t*5);
    ctx.save();ctx.translate(529,310);ctx.scale(pulse,pulse);ctx.rotate(-.10);
    ctx.fillStyle='#ffc758';ctx.strokeStyle='#dc942a';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(-7,-20);ctx.lineTo(15,-63);ctx.quadraticCurveTo(20,-69,25,-63);ctx.lineTo(40,-50);ctx.lineTo(0,-15);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(4,3);ctx.lineTo(57,-11);ctx.quadraticCurveTo(62,-12,63,-6);ctx.lineTo(65,6);ctx.lineTo(6,12);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.restore();
  }
  function smallBubble(f) {
    if(f<442)return;
    const u=frameProgress(f,442,453),e=1-(1-u)**3;
    ctx.save();ctx.globalAlpha=e;ctx.translate(231,430);ctx.scale(.65+.35*e+.07*Math.sin(Math.PI*u),.65+.35*e+.07*Math.sin(Math.PI*u));ctx.rotate(-.13);
    ctx.shadowColor='#0a325a26';ctx.shadowBlur=8;ctx.shadowOffsetY=6;
    roundRect(-54,-30,108,65,16);ctx.fillStyle='#f8fcff';ctx.fill();
    ctx.beginPath();ctx.moveTo(-13,32);ctx.lineTo(-23,48);ctx.lineTo(14,33);ctx.closePath();ctx.fill();
    ctx.shadowColor='transparent';
    for(const x of [-29,0,29]) {ctx.beginPath();ctx.arc(x,2,7.8,0,Math.PI*2);ctx.fillStyle='#1674cf';ctx.fill();}
    ctx.restore();
  }
  function paint(frame) {
    const f=clamp(frame,0,FRAMES-1),s=sceneAt(f);
    ctx.clearRect(0,0,W,H);board();
    ctx.save();roundRect(5,5,W-10,H-10,12);ctx.clip();
    s.items.forEach((item,i)=>drawArt(item,f,i));
    if(s.start===439){smallBubble(f);accentRays(f);}
    s.items.forEach(tag);
    s.items.forEach(item=>stroke(item,f));
    const pose=handPose(s,f);
    // Subtle previous-position exposures only on rapid transfers; hard cuts retain clean frame.
    if(pose.moving && f>s.start+1) {
      for(const [offset,a] of [[.22,.055],[.10,.11]])paintHand(handPose(s,Math.max(s.start,f-offset)),f-offset,a);
    }
    paintHand(pose,f);
    ctx.restore();
  }
  function clock(seconds) {
    const whole=Math.floor(seconds),m=Math.floor(whole/60);
    return String(m).padStart(2,'0')+':'+(seconds-m*60).toFixed(3).padStart(6,'0');
  }
  let ready=false,playing=false,position=0,anchor=0,lastRate=1,raf=0;
  function updateUI() {
    const f=clamp(Math.floor(position+.00001),0,FRAMES-1),s=sceneAt(f),index=scenes.indexOf(s);
    ui.range.value=String(f);ui.time.textContent=clock(position/FPS);
    ui.frame.textContent='Frame '+String(f).padStart(3,'0')+' / 525';
    ui.scene.textContent=s.name;ui.progress.style.width=(position/(FRAMES-1)*100)+'%';
    ui.scenes.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
    ui.play.textContent=playing?'Pause':'Play';
    ui.play.setAttribute('aria-label',playing?'Pause animation':'Play animation');
  }
  function show(frame) {
    position=clamp(frame,0,FRAMES-1);
    if(ready)paint(position);
    updateUI();
  }
  function tick(now) {
    if(!playing)return;
    const elapsed=(now-anchor)/1000*FPS*lastRate;
    if(elapsed>=FRAMES) {
      if(ui.loop.checked) { anchor=now;show(0); }
      else { pause();show(FRAMES-1);return; }
    } else show(elapsed);
    raf=requestAnimationFrame(tick);
  }
  function play() {
    if(!ready||playing)return;
    if(position>=FRAMES-1)show(0);
    playing=true;lastRate=Number(ui.speed.value);anchor=performance.now()-position/FPS/lastRate*1000;
    updateUI();raf=requestAnimationFrame(tick);
  }
  function pause() {
    playing=false;cancelAnimationFrame(raf);updateUI();
  }
  function seek(f,keepPlaying=false) {
    const was=playing;pause();show(Number(f));if(keepPlaying&&was)play();
  }
  ui.play.addEventListener('click',()=>playing?pause():play());
  ui.range.addEventListener('input',()=>seek(ui.range.value));
  document.getElementById('restart').addEventListener('click',()=>seek(0,true));
  document.getElementById('prevFrame').addEventListener('click',()=>seek(Math.floor(position)-1));
  document.getElementById('nextFrame').addEventListener('click',()=>seek(Math.floor(position)+1));
  ui.scenes.forEach((button,i)=>button.addEventListener('click',()=>seek(scenes[i].start,true)));
  ui.speed.addEventListener('change',()=>{if(playing){pause();play();}});
  document.addEventListener('keydown',e=>{
    if(['INPUT','BUTTON','SELECT'].includes(document.activeElement?.tagName))return;
    if(e.code==='Space'){e.preventDefault();playing?pause():play();}
    if(e.code==='ArrowLeft'){e.preventDefault();seek(Math.floor(position)-1);}
    if(e.code==='ArrowRight'){e.preventDefault();seek(Math.floor(position)+1);}
  });
  window.renderAt=seconds=>{pause();show(clamp(seconds*FPS,0,FRAMES-1));};
  window.motionTimeline={fps:FPS,width:W,height:H,duration:FRAMES/FPS,scenes,renderAt:window.renderAt};
  const imageLoad=(img,src)=>new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Unable to load image asset'));img.src=src;});
  Promise.all([imageLoad(atlas,ASSETS.atlas),imageLoad(hand,ASSETS.hand),document.fonts.load('700 39px Oswald')])
    .then(()=>{ready=true;ui.status.hidden=true;ui.play.disabled=false;show(0);window.motionReady=true;})
    .catch(error=>{ui.status.hidden=false;ui.status.textContent=error.message+' — keep the assets folder with this HTML.';console.error(error);});
  board(); updateUI();
})();
