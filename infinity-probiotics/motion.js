// 720 × 1280 logical grid. Actual export is 1.5x.
const clamp=v=>Math.max(0,Math.min(1,v)), ease=v=>1-Math.pow(1-clamp(v),3)
function paint(c,images,time){
 const k=cues.findLastIndex(a=>a[0]<=time),red='#f31623',paper='#fdf6ef',black='#060506'
 c.save();c.scale(c.canvas.width/720,c.canvas.height/1280)
 function transform(x,y,s=1,r=0){c.translate(x,y);c.rotate(r);c.scale(s,s)}
 function rect(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function disk(x,y,r,color){c.beginPath();c.arc(x,y,r,0,7);if(color){c.fillStyle=color;c.fill()}else c.clip()}
 function icon(id,x,y,s,r,t){c.save();transform(x,y,s,r);art(c,id,t);c.restore()}
 function grid(x,y,dark){
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)disk(x+a*68,y+b*68,2,dark?'#ffffff39':'#0d101525')
 }
 function scene(i){
 const [a,mode,id,one,two,fx]=cues[i],t=time-a,L=(cues[i+1]?.[0]??duration)-a,p=clamp(t/L),z=1-Math.exp(-4*p),dark=['night','black','spin','film'].includes(mode),ink=dark?'#fff':black
 c.save()
 if(fx==='iris')disk(360,640,Math.max(1,780*(t+.014)/.213))
 rect(0,0,720,1280,dark?black:paper)
 function words(label,x,y,size,width,color,delay=0,bold=false,glow=dark,stagger=.117){
 c.save();c.font=size+'px Ink'+(bold?850:550);c.textBaseline='middle';c.textAlign='left'
 let list=label.split(' '),gap=size*.21,ws=list.map(v=>c.measureText(v).width),w=ws.reduce((a,b)=>a+b)+gap*(list.length-1),s=Math.min(1,width/w)
 transform(x,y,s);let left=-w/2
 list.forEach((v,j)=>{let e=ease((t-delay-j*stagger)/.225);if(e>0){
 c.globalAlpha=e;c.fillStyle=color
 if(glow){c.shadowColor=color+'75';c.shadowBlur=26}
 c.fillText(v,left,(1-e)*43)
 }left+=ws[j]+gap})
 c.restore()
 }
 function ribbon(){
 c.save();c.beginPath();c.moveTo(-45,-65);c.bezierCurveTo(600,284,67,1030,800,1350);c.lineWidth=134;c.strokeStyle='#c3bbb5';c.setLineDash([2000*ease(t/.55)+.01,2200]);c.stroke();c.restore()
 }
 if(mode==='hero'){
 grid(355,680,false)
 let rise=.64+.36*z
 icon(id,129-143*z,664,1.72*rise,-.33+.28*z,t)
 c.save();transform(541,362-116*z,rise);for(let j=0;j<37;j++)rect(j*4-73,-28,1+(j*7%3),56,black);c.restore()
 let x=467+12*z
 words(one,x,522,62,410,black,.015)
 words(two,x,604,107,410,red,.5,true)
 rect(362,1000,251,2,black);words('INFINITY  /  PROBIOTICS',490,1023,17,251,black,.23,true)
 }else if(mode==='night'||mode==='spin'){
 let spin=mode==='spin'
 c.save();transform(360,640,.56+.45*z,spin?-1.28*(1-z):0)
 grid(0,0,true)
 let halo=c.createRadialGradient(0,0,0,0,0,320);halo.addColorStop(0,'#fff2');halo.addColorStop(1,'#ffffff00');rect(-320,-320,640,640,halo)
 icon(id,0,-6,1.08+.09*z,.09*Math.sin(4*t),t)
 words(one,0,-287,70,575,'#fff',.025)
 words(two,0,286,105,622,red,Math.min(.56,L*.41),true)
 c.restore()
 }else if(mode==='paper'){
 ribbon()
 c.save();c.globalAlpha=.25;icon(id,665,7,1.18,-.2,t);icon(id,27,1136,1.31,.35,t);c.restore()
 c.save();transform(360,640,.62+.38*ease(t/.38),.42*clamp((p-.84)/.16)**2)
 grid(0,43,false)
 words(one,0,-249,65,565,ink,.035)
 words(two,0,-153,96,599,red,Math.min(.39,L*.38),true)
 icon(id,0,104,.98,.12*Math.sin(3*t),t);c.restore()
 }else if(mode==='note'){
 ribbon();c.save();transform(360,640,.64+.37*z)
 c.shadowColor='#100a1b55';c.shadowBlur=32;c.shadowOffsetY=22;rect(-232,-268,464,536,'#343338');c.shadowColor='transparent'
 icon(id,0,-151,.45,-.6,t)
 words(one,0,-12,78,390,'#fff',0,true)
 words('+',0,73,74,90,'#ff6465',.76,true)
 words(two,0,153,80,397,'#fff',1.19,true)
 disk(3,-263,25,'#9b0011');disk(13,-276,19,red);disk(8,-282,6,'#ff938b');c.restore()
 }else if(mode==='photo'||mode==='film'){
 let img=images[id],box=mode==='film',y=box?605:772
 if(!box){grid(360,680,false)}
 c.save();transform(360,y,.77+.24*z,box?-.23*(1-z):.1*(1-z))
 let w=box?587:576,h=box?612:744
 c.shadowBlur=33;c.shadowColor=box?'#fff2':'#0003';c.shadowOffsetY=14;rect(-w/2,-h/2,w,h,ink,box?53:288);c.shadowColor='transparent';c.clip()
 let W=w*(1.04+.12*p),H=W*img.height/img.width
 c.drawImage(img,-W/2,-H*(id==='shot0'?.659:id==='shot1'?.597:.533),W,H)
 c.restore()
 if(box){
 words(one,360,217,66,598,ink,.04)
 words(two,360,1009,99,608,red,.39,true)
 }else{
 words(one,360,215,67,540,black,0)
 words(two,360,305,111,633,red,.29,true)
 }
 }else{
 let num=mode==='number',scale=num?(t<.21?1.1*ease(t/.21):1+.1*(1-ease((t-.21)/.22))):.955+.05*z
 c.save();transform(360,640,scale)
 words(one,0,num?-82:-48,num?72:62,576,ink,.025)
 words(two,0,num?50:42,num?157:105,632,red,Math.min(.342,L*.34),true)
 c.restore()
 }
 if(fx==='pulse'&&t>.39&&t<1.5){c.save();c.globalAlpha=clamp((1.5-t)/.97);disk(360,640,(t-.39)*1360,'#ff142629');c.strokeStyle=red;c.lineWidth=11;c.stroke();c.restore()}
 if(fx==='flash'&&t<.235){c.save();c.globalAlpha=1-ease(t/.235);rect(0,0,720,1280,'white');c.restore()}
 c.restore()
 }
 if(cues[k][5]==='iris'&&time-cues[k][0]<.23)scene(k-1)
 scene(k)
 if(cues[k+1]?.[5]==='blink'){let j=Math.ceil((cues[k+1][0]-time)*25);if(j<=5){c.globalAlpha=[0,.5,0,.5,1,.5][j];rect(0,0,720,1280,black)}}
 c.restore()
}
