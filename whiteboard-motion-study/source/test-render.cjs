const fs=require('fs'),path=require('path'),assert=require('assert');
const {createCanvas,Image,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'..');
GlobalFonts.registerFromPath(path.join(root,'assets/oswald-bold.ttf'),'Oswald');
const canvas=createCanvas(720,1280);
class El {
 constructor(){this.style={};this.value='0';this.checked=false;this.listeners={};this.attrs={};this.textContent='';}
 addEventListener(type,fn){this.listeners[type]=fn;}
 setAttribute(name,val){this.attrs[name]=val;}
 trigger(type){this.listeners[type]?.({});}
}
const ids=['playButton','seek','timeReadout','frameReadout','sceneReadout','progress','speed','loop','loadStatus','restart','prevFrame','nextFrame'];
const els=Object.fromEntries(ids.map(id=>[id,new El()]));els.speed.value='1';
const sBtns=[0,1,2,3].map(()=>new El());
global.document={getElementById:id=>id==='motionCanvas'?canvas:els[id],querySelectorAll:()=>sBtns,fonts:{load:()=>Promise.resolve()},addEventListener:()=>{},activeElement:null};
global.requestAnimationFrame=fn=>setTimeout(()=>fn(performance.now()),16);
global.cancelAnimationFrame=clearTimeout;
global.window=global;
class LocalImage extends Image {
 set src(v){super.src=fs.readFileSync(path.resolve(root,v));}
}
global.Image=LocalImage;
require(path.join(root,'source/timeline.js'));
(async()=>{
 for(let i=0;i<100&&!window.motionReady;i++)await new Promise(r=>setTimeout(r,25));
 assert(window.motionReady,'assets loaded');
 assert.equal(window.motionTimeline.duration,526/30);
 let scenes={};
 for(const f of [0,30,100,150,151,180,278,279,332,438,439,470,525]) {
  window.renderAt(f/30);scenes[f]=els.sceneReadout.textContent;
  if(process.env.CAPTURE_DIR){fs.mkdirSync(process.env.CAPTURE_DIR,{recursive:true});fs.writeFileSync(path.join(process.env.CAPTURE_DIR,'preview-'+String(f).padStart(3,'0')+'.png'),canvas.toBuffer('image/png'));}
 }
 assert.equal(scenes[150],'Kidneys & liver');assert.equal(scenes[151],'Brain & heart');
 assert.equal(scenes[278],'Brain & heart');assert.equal(scenes[279],'Lungs & bones');
 assert.equal(scenes[438],'Lungs & bones');assert.equal(scenes[439],'Follow CTA');
 console.log('cuts',scenes);
 sBtns[2].trigger('click');assert.match(els.frameReadout.textContent,/279/);
 els.nextFrame.trigger('click');assert.match(els.frameReadout.textContent,/280/);
 els.prevFrame.trigger('click');assert.match(els.frameReadout.textContent,/279/);
 els.seek.value='439';els.seek.trigger('input');assert.equal(els.sceneReadout.textContent,'Follow CTA');
 els.restart.trigger('click');assert.match(els.frameReadout.textContent,/000/);
 els.playButton.trigger('click');await new Promise(r=>setTimeout(r,200));
 assert.notEqual(els.frameReadout.textContent,'Frame 000 / 525');els.playButton.trigger('click');
 console.log('PASS: render, asset load, scene starts, scrub, frame steps, play/pause, restart, duration');
 console.log('Note: Node canvas and DOM shim, not actual Chromium browser.');
})();
