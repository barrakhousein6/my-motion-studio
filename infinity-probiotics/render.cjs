const {createCanvas,loadImage,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(const w of [550,850])GlobalFonts.registerFromPath(w+'.ttf','Ink'+w)
const code=['cues','art','motion'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')
const {paint,cues}=new Function('Path2D',code+';return {paint,cues}')(Path2D)
async function run(){
const images={}
for(const name of ['shot0','shot1','shot2','late0'])images[name]=await loadImage(name+'.jpg')
let test=process.argv.includes('test'),c=createCanvas(1080,1920),ctx=c.getContext('2d')
if(test){let sheet=createCanvas(8*144,5*256)
cues.forEach(([a],i)=>{paint(ctx,images,a+((cues[i+1]?.[0]||61.08)-a)*.79);sheet.getContext('2d').drawImage(c,i%8*144,Math.floor(i/8)*256,144,256)})
fs.writeFileSync('../sheet.png',sheet.toBuffer('image/png'));return}
for(let f=0;f<3665;f++){
paint(ctx,images,f/60)
if(!process.stdout.write(c.data()))await new Promise(r=>process.stdout.once('drain',r))
if(f%300===0)console.error(f)
}}
run()
