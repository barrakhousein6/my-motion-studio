// All icon coordinates relative to a 300-unit diameter.
function art(c,id,t){
 const red='#f51927',black='#271622'
 function path(d,fill,stroke,w=6){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}}
 function circle(x,y,r,color){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=color;c.fill()}
 function grad(a,b,z){let g=c.createLinearGradient(-60,-130,56,136);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,z);return g}
 function ball(x,y,r,a,b,z){let g=c.createRadialGradient(x-r*.38,y-r*.52,r*.04,x,y,r);g.addColorStop(0,a);g.addColorStop(.67,b);g.addColorStop(1,z);circle(x,y,r,g);circle(x-r*.43,y-r*.55,r*.13,'#ffffff92')}
 const gold=grad('#fff495','#ffbc0b','#eb6204'), cherry=grad('#ffae95','#ff343d','#9f0019'),ice=grad('#f9ffff','#64d9fb','#155bee')
 c.lineJoin=c.lineCap='round'
 if(id==='face'||id==='smile'){
 ball(0,0,145,'#fff9b0','#ffcc25','#ee7409')
 for(let x of [-1,1]){
 c.save();c.scale(x,1)
 if(id==='smile'){
 path('M9 -48 Q80 -58 139 -44 L126 3 Q116 36 70 27 Q19 24 9 -48','#17141a')
 path('M39 -37 L87 -41 L64 10 L47 4Z','#ffffff28')
 }else{
 path('M33 -59 Q61 -46 83 -70',null,black,10)
 c.fillStyle=black;c.beginPath();c.ellipse(55,-16,11,21,0,0,7);c.fill()
 circle(51,-23,4,'#fff')
 }
 circle(88,39,24,'#ff624490');c.restore()
 }
 if(id==='smile'){path('M-18 -33 L18 -33',null,black,13);path('M-59 50 Q0 102 63 47 Q4 146 -59 50',black)}
 else{path('M-31 65 Q0 34 31 65',null,black,10);path('M-49 95 Q0 119 50 95',null,'#be611a',6)}
 if(id==='face')for(let [x,y,s] of [[-131,45,.8],[134,-87,1],[88,-151,.52]]){
 c.save();c.translate(x,y+9*Math.sin(6*t+x));c.scale(s,s);path('M0 -46 Q-52 15 0 24 Q52 15 0 -46','#4cc4ff','#c8f9ff',3);circle(-8,2,5,'white');c.restore()}
 }else if(id==='gut'){
 path('M-65 -162 C-69 -58 -5 -44 -44 0 C-84 45 -9 112 94 50 C186 -5 136 -153 45 -117 C-5 -92 -14 -102 -14 -162',cherry,'#ffac9e')
 path('M-38 50 C-144 -78 -186 99 -94 116 S110 72 85 155',null,'#ad253f',45)
 path('M-38 46 C-144 -82 -186 95 -94 112 S110 68 85 151',null,'#ff8378',36)
 for(let i=0;i<8;i++)ball(48+52*Math.sin(i*5),-22+44*Math.cos(i*9+t*2),10+i*2,'white','#9ad7ff','#5274eb')
 }else if(id==='target'){
 for(let i=5;i;i--)circle(0,0,i*29,i%2?cherry:'#fff7eb')
 path('M0 0 L148 -148 M83 -83 L86 -137 L142 -185 L140 -140 L188 -143 L135 -87Z','#5dd5ed','#124e7f',12)
 }else if(id==='bag'){
 path('M-65 -55 Q-65 -202 0 -202 Q65 -202 65 -55',null,'#75420b',19)
 path('M-128 -83 L128 -83 L151 139 Q0 162 -151 139Z',gold)
 path('M-55 33 L-10 78 L68 -13',null,'#fff',24)
 }else if(id==='heart')path('M0 147 C-321 -68 -81 -208 0 -83 C93 -215 309 -51 0 147',cherry,'#ffa193')
 else if(id==='star')path('M0 -155 L47 -51 L161 -42 L76 37 L99 144 L0 86 L-99 144 L-76 37 L-161 -42 L-47 -51Z',gold,'#ffdb57')
 else if(id==='bolt')path('M22 -173 L-128 35 L-21 35 L-53 173 L134 -57 L22 -57 L95 -173Z',gold,'#ffdf80')
 else for(let i=0;i<5;i++){
 c.save();c.translate([0,-113,102,-78,111][i], [0,-85,-123,119,93][i]+10*Math.sin(t*4+i))
 c.rotate(.7*Math.sin(i*12+t*2)+.6);let s=[1,.48,.32,.37,.5][i];c.scale(s,s)
 c.beginPath();c.roundRect(-58,-133,116,266,58);c.clip()
 c.fillStyle=id==='bugs'?ice:cherry;c.fillRect(-60,-135,120,270)
 c.fillStyle=id==='bugs'?'#17ccbc':'#f6f7ff';c.fillRect(-60,0,120,135)
 let g=c.createLinearGradient(-58,0,58,0);['#09193846','#ffffff96','#ffffff00','#0a0f3244'].forEach((a,i)=>g.addColorStop(i/3,a));c.fillStyle=g;c.fillRect(-60,-135,120,270);c.restore()
 }
}
