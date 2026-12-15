function projectDocs(rows, colors) {
 const marks=[0,140,323,507,691,786,896]
 const types=['Hook','Dial','Swipe','Fold','Recap','Closing']
 const beats=[[18,42,60,90],[180,198,228,300],[342,366,400,426],[534,546,576,600],[710,724,738,750],[810,834,855,864]]
 const clean=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('|','&#124;').replaceAll('*','&#42;').replaceAll('`','&#96;')
 let motion=`# Infinity Probiotics · Motion

[Design and copy](DESIGN.md) · [Animation source](motion.js) · [Timing data](copy.js)

The 720 × 1280 composition runs for 3,665 frames at 60 fps. Four chapters share six motion sequences. The GSAP timeline drives a single time value. Each scene stretches its own sequence to fit the boundaries below. The voice recording stays at its original speed.

## Timeline in seconds

Start is inclusive and end is exclusive. Times are rounded to milliseconds. The four cues in each row follow the event order in the corresponding section below. They describe programmed animation times, not measured word boundaries.

|Scene|Chapter|Sequence|Start|End|Duration|Four cues in order|
|---|---|---|---:|---:|---:|---|
`
 let design=`# Infinity Probiotics · Design

[Motion and cue times](MOTION.md) · [Editor](editor.html) · [Styles](style.css)

## Composition

The canvas is 720 × 1280 with a vertical centerline at x = 360. Use photographic cutouts over a colored disk, a small italic prompt and a condensed display headline. Keep the product label in color. The last card reverses the contrast on a charcoal field.

|Role|Color|Application|
|---|---|---|
|Accent|${colors.orange}|Disks, ring, check marks and dial payoff|
|Ink|${colors.ink}|Main typography, dial pointer and swipe mark|
|Paper|${colors.paper}|Light scenes and return wipes|
|Charcoal|#282727|Closing field|
|Halo|#684333|Outer ring behind the final disk|
|White|#ffffff|Closing type and beam highlight|

Anton comes from assets/anton.ttf. Headlines use individually scaled glyphs and fitted widths. Prompts use italic Georgia with a serif fallback. Closing text uses bold Arial with a sans-serif fallback. The paper grid repeats every 63 px. Cutout shadows shift 4 px right and 7 px down. A fixed grain layer uses overlay blending at 14% opacity.

## Scene inventory

Artwork names refer to PNG files in assets. Slashes separate text fields in reading order. The dial and swipe include a fixed gauge and pointing hand respectively.

|Scene|Chapter|Sequence|Artwork|On-screen copy|
|---|---|---|---|---|
`
 rows.forEach((p,i)=>{
  const art=[p.hook[0],p.badge||['drop','smile','jar','bottle'][i],p.push[0],p.fold[0],p.recap[0],p.pointer||'hand']
  const copy=[p.hook.slice(1),p.dial,[String(i+1)+'.',...p.push.slice(1)],p.fold.slice(1),p.recap[1],p.closing]
  types.forEach((type,j)=>{
   const start=p.times[j],end=p.times[j+1],span=end-start
   const times=beats[j].map(f=>{
    const target=(f-marks[j])/(marks[j+1]-marks[j])
    let lo=0,hi=1
    for(let step=0;step<30;step++){
     const v=(lo+hi)/2
     const curve=p.layers?.[j]?.curve
     const progress=curve==='Smooth'?v*v*(3-2*v):curve==='Fast start'?1-(1-v)**2:curve==='Slow start'?v*v:v
     if(progress<target)lo=v;else hi=v
    }
    return (start+span*(lo+hi)/2).toFixed(3)
   })
   const id='|'+(i*6+j+1)+'|'+(i+1)+'|'+type+'|'
   motion+=id+[start,end,span].map(v=>v.toFixed(3)).join('|')+'|'+times.join(' · ')+'|\n'
   const cfg=p.layers?.[j]||{}
   const assetName=id=>clean(globalThis.projectMedia?.[id]?.name||id)
   design+=id+assetName(cfg.art?.src||art[j])+'|'+copy[j].map(clean).join(' / ')+'|\n'
  })
 })
 motion+=`
## Cue order and movement

1. **Hook** — Disk reaches radius 156 px, cutout lands, headline reaches 109% scale, headline settles. The cutout rocks with an 8° cosine envelope. Chapters two through four peel away the preceding dark card during the first 15 master frames.
2. **Dial** — Pan finishes, headline finishes, accent settles, needle reaches noon. Translate the groups left over 720 px with horizontal blur peaking at 9 px. The paper moves at one fifth of that distance. The needle rotates from 210° through 300° to 360°.
3. **Swipe** — Ring reaches outer radius 525 px, finger reaches the cutout, cutout exits, stroke finishes. The artwork rises in front of the opening. Its exit follows a power curve with exponent 1.7. The finger reverses independently.
4. **Fold** — Cutout nears its resting position, letters finish, beam goes dark, beam returns. Intersect a diagonal mask with a rough moving edge. Clip the light to the disk and vary its opacity between 0 and 0.83.
5. **Recap** — First, second and third check strokes start, then the last finishes. A widening diagonal tear exposes the artwork. The words rise eight master frames apart. The checks start fourteen master frames apart.
6. **Closing** — Accent dot appears, disk reaches radius 225 px, hand and halo settle, final glyph appears. The charcoal edge descends from the upper right. Character count advances in steps. Hold the completed card until the next chapter or end.

## Playback and editing

Master boundaries are 0, 140, 323, 507, 691, 786 and 896. Within a scene, linearly map elapsed time to the corresponding master interval. Indexed positions interpolate linearly. Fast arrivals use cubic ease-out. Letter pops use 1 + 2.5(t − 1)³ + 1.5(t − 1)² for normalized progress t.

The local player follows assets/voice.mp3, which lasts 61.07425 seconds. Editing a scene end moves the next start. Check the spoken phrase after moving a boundary. The final composition ends at 61.083333 seconds. The browser editor regenerates both Markdown files on export.
`
 design+=`
## Layout at rest

Coordinates use source pixels from the top left. Dimensions describe image containers. Transparent margins and aspect fitting affect visible bounds.

|Sequence|Artwork and backing|Typography|
|---|---|---|
|Hook|435 × 441 centered at (360, 500). Disk centered at (360, 570), radius 262.|Prompt baseline 806. Title baseline 994, width 495.|
|Dial|Gauge group at (298, 423). Badge at (530, 519), rotated −10°.|Prompt, headline and accent baselines 705, 867 and 1016.|
|Swipe|432 × 578 image near (360, 727), rotated −9°. Hand enters from the right.|Number, title and caption baselines 551, 723 and 812.|
|Fold|382 × 435 image at (307, 464), rotated −6°. Disk centered at (360, 441).|Caption baseline 752. Title baseline 890, width 537.|
|Recap|Disk centered at (360, 534), radius 233. Check centers at x = 185, 360 and 535.|Three words share baseline 981.|
|Closing|Disk and halo centered at (358, 630). Pointer settles at (405, 770).|White lines at 585 and 663, fitted to widths up to 331 and 396.|

The Malay captions condense the supplied narration. Verify health, certification and sales claims before publication. The Markdown files describe the edit. Keep the project ZIP for the executable animation, fonts, images and audio.
`
 let visual=[],timing=[]
 rows.forEach((p,i)=>Object.entries(p.layers||{}).forEach(([j,items])=>{
  const scene=i*6+Number(j)+1
  for(const [key,item] of Object.entries(items)){
   if(key==='curve'){timing.push('- Scene '+scene+' · '+item);continue}
   const prefix='- Scene '+scene+' · '+key+' · '
   const values=Object.entries(item).filter(([k])=>!['in','out'].includes(k)).map(([k,v])=>k+' = '+clean(String(globalThis.projectMedia?.[v]?.name||v)))
   if(values.length)visual.push(prefix+values.join(', '))
   if(item.in||item.out)timing.push(prefix+(item.in||0)+' s to '+(item.out?item.out+' s':'scene end'))
  }
 }))
 if(visual.length)design+='\n## Layer overrides\n\nThese changes apply over the base layout. Offsets use canvas units and size uses percent. Text fields start at t0.\n\n'+visual.join('\n')+'\n'
 if(timing.length)motion+='\n## Motion curves and visibility windows\n\nVisibility times are relative to each scene. The cue table includes curve adjustments.\n\n'+timing.join('\n')+'\n'
 return {'MOTION.md':motion,'DESIGN.md':design}
}
