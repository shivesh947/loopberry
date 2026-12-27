// Dimensions in the editor are the finished pocket. The sheet planner uses
// the entire cut outline, including both side tabs and the closing flap.
const defaultItems=[true,true,true,false]
const flapShapes=['Rounded','Pointed','Straight']
let included=[...defaultItems]
const chosenIndices=()=>included.flatMap((yes,i)=>yes?[i]:[])
const selectedCards=()=>chosenIndices().map(i=>cards[i])
function matchingEnvelope(header){
 const o={...defaults[3]}
 for(const key of ['theme','accent','paper','ink','pattern','initial','font','title','sub','border']){
  if(header[key]!==undefined)o[key]=header[key]
 }
 syncMotifOptions(o,header)
 return o
}
function envelopeSize(o){
 const tab=o.tab,flap=+(o.h*o.flap/100).toFixed(2)
 // The back is a little shorter, leaving a lip to reach the contents.
 const rear=o.h-Math.min(3,o.h*.055)
 return {w:+(o.w+2*tab).toFixed(2),h:+(o.h+flap+rear).toFixed(3),tab,flap,rear}
}
const footprint=(o,i)=>i===3?envelopeSize(o):o
const pieceArt=(o,i,id,embed,turned)=>i===3?envelopeArt(o,id,embed,turned):art(o,i,id,embed,turned)
function envelopeArt(o,id='art3',embed=false,turned=false){
 const flat=envelopeSize(o),W=flat.w*10,H=flat.h*10,w=o.w*10,h=o.h*10
 const L=o.tab*10,R=L+w,T=flat.flap*10,B=T+h,X=L+w/2
 const notch=Math.min(87,w*.14,h*.15),lift=Math.min(42,notch*.63,T*.35)
 const lip=h-flat.rear*10,bevel=Math.min(L*.78,h*.12),top=lip+9
 const r=Math.min(T*.7,w*.18),curve=Math.min(T*.2,15)
 const lid=o.lid==='Pointed'
  ?'L'+(X-curve)+' 5Q'+X+' -5 '+(X+curve)+' 5L'+R+' '+T
  :o.lid==='Straight'
   ?'L'+(L+r*.37)+' 0H'+(R-r*.37)+'L'+R+' '+T
   :'L'+(L+r*.32)+' '+r+'Q'+(L+r*.52)+' 0 '+(L+1.5*r)+' 0H'+(R-1.5*r)+'Q'+(R-r*.52)+' 0 '+(R-r*.32)+' '+r+'L'+R+' '+T
 const tabPath=(x,outer)=>'M'+x+' '+(T+top)+'L'+outer+' '+(T+top+bevel)+'V'+(B-bevel)+'L'+x+' '+(B-6)+'Z'
 const backEdge='L'+(R-6)+' '+H+'H'+(X+notch)+'C'+(X+notch*.63)+' '+H+' '+(X+notch*.69)+' '+(H-lift)+' '+X+' '+(H-lift)+'S'+(X-notch*.63)+' '+H+' '+(X-notch)+' '+H+'H'+(L+6)+'L'+L+' '+B
 const lidPath='M'+L+' '+T+lid
 const rim=lidPath+'V'+(T+top)+'L'+W+' '+(T+top+bevel)+'V'+(B-bevel)+'L'+R+' '+(B-6)+'V'+B+backEdge+
  'V'+(B-6)+'L0 '+(B-bevel)+'V'+(T+top+bevel)+'L'+L+' '+(T+top)+'Z'
 const folds='M'+L+' '+T+'H'+R+'M'+L+' '+(T+top)+'V'+(B-6)+'M'+R+' '+(T+top)+'V'+(B-6)+'M'+L+' '+B+'H'+R
 const foldInk='#39618b',cutInk='#594451'
 const hatch='<pattern id="'+id+'-hatch" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="23" height="23" fill="#fff2d8"/>'+line('M0 0V23','#e8bf86',6)+'</pattern>'
 const glue=(x,outer)=>'<g data-tab="glue">'+path(tabPath(x,outer),'url(#'+id+'-hatch)')+
  group((x+outer)/2,(T+top+B)/2,1,'<rect x="-57" y="-19" width="114" height="38" rx="10" fill="#fff9ec"/><text text-anchor="middle" y="9" font-family="Nunito,sans-serif" font-size="25" letter-spacing="3" font-weight="900" fill="#85512d">GLUE</text>',x===L?-90:90)+'</g>'
 const front=art(o,3,id).replace(/width="[^"]+mm" height="[^"]+mm"/,'data-face="front" x="'+L+'" y="'+T+'" width="'+w+'" height="'+h+'"')
 const backH=H-B
 // The outside of the back and closing flap end up upside down after folding.
 const reverse=group(X,B+backH/2,1,paperPrint(o,id+'-reverse',w,backH)+
  (o.deco?group(0,-backH*.22,1,group(0,0,Math.min(w,h)*.00124,heart(o.accent))+
   line('M-145 0Q-112 -17 -92 0T-46 0M46 0Q69 -17 92 0T145 0',tint(o.accent,-.17),3)) :''),180)
 const seal=o.icon&&!o.removed?.includes('theme')?group(X,T*.56,Math.min(w*.13,T*.55)/100,layerMotif(o),180):''
 const foldedGuide=path(folds,'none','#fffdfc',4.8)+path(folds,'none',foldInk,3.1,'data-guide="fold" stroke-dasharray="19 12"')
 const [vw,vh]=turned?[H,W]:[W,H]
 return '<svg xmlns="http://www.w3.org/2000/svg" data-envelope="flat" width="'+(vw/10)+'mm" height="'+(vh/10)+'mm" viewBox="0 0 '+vw+' '+vh+'" stroke-linecap="round" stroke-linejoin="round">'+
  (embed?'<style>'+document.querySelector('#fonts').textContent+'</style>':'')+
  '<defs>'+hatch+'<clipPath id="'+id+'-cut">'+path(rim,'#fff')+'</clipPath></defs><g'+(turned?' transform="translate('+H+' 0) rotate(90)"':'')+'>'+
  '<g clip-path="url(#'+id+'-cut)">'+path(rim,tint(o.paper,.34))+reverse+
  path(lidPath+'Z',tint(o.accent,.64))+seal+glue(L,0)+glue(R,W)+front+
  foldedGuide+path(rim,'none',cutInk,4.6,'data-guide="cut"')+'</g></g></svg>'
}
function envelopeControls(o){
 const flat=envelopeSize(o)
 const direction=o.w>=o.h?'Horizontal':'Vertical'
 const orientations=['Horizontal','Vertical'].map((v,i)=>'<button class="direction '+(v===direction?'on':'')+'" data-orient="'+v+'" aria-pressed="'+(v===direction)+'">'+icons[i?'rectangle-vertical':'rectangle-horizontal']+v+'</button>').join('')
 return '<div class="env-settings">'+grid(2,orientations)+
  '<div class="flat-info"><span>Unfolded</span><strong id="flat-size">'+dims(flat)+'</strong></div>'+
  select('lid','Closing flap',flapShapes)+slider('flap','Flap depth',20,45)+
  field('Glue tab width','<input type="range" data-k="tab" value="'+o.tab+'" min="6" max="14">',counter('tab',o.tab+' mm'))+
  '<div class="net-key"><span>Cut</span><span>Fold</span><span>Glue</span></div>'+
  '<button id="fold-guide">'+icons['circle-help']+'How to fold & glue</button></div>'
}
function showFoldGuide(){
 const o=cards[3],a=o.accent,p=o.paper,b=tint(a,.6),s=tint(a,-.46)
 const drawing=(n)=>{
  const panel=path('M-35 -20H35V25H-35Z',n===2?p:'#fffefa',s,1.7)
  const lid=path('M-35 -20L-25 -41H25L35 -20Z',b,s,1.7)
  const tabs=path(n===0?'M-35 -17L-45 -12V19L-35 23ZM35 -17L45 -12V19L35 23Z':'M-35 -17L-26 -12V19L-35 23ZM35 -17L26 -12V19L35 23Z','#ffdd9b','#ab6939',1.7)
  const back=path('M-35 25H35L34 65H8Q0 56 -8 65H-34Z',n===0?p:'#fffdfb',s,1.7)
  const closed=path('M-35 -20H35L24 2Q0 20 -24 2Z',b,s,1.7)+group(0,-1,.23,layerMotif(o))
  return svg(panel+(n===2?closed:lid+tabs+back+path('M-35 -20H35M-35 25H35M-35 -18V23M35 -18V23','none',s,1.6,'stroke-dasharray="4 3"')+
   (n===1?line('M14 48Q41 32 12 11L20 10M12 11L13 20',s,3):group(0,0,.21,heart(a)))),'-53 -47 106 118')
 }
 const steps=[
  ['Cut and crease','Print at 100%. Cut along the solid outline and thumb notch. Crease the four blue dashed seams. The inset stitching is decorative.'],
  ['Fold and glue','Place the printed side face down. Fold both side tabs inward. Apply a thin layer of glue to the striped faces only.'],
  ['Make the pocket','Fold the lower panel up onto the tabs. Press the sides and let them dry. Insert your card and fold the lid down.']
 ]
 modal.innerHTML='<div class="between"><h2>Assemble your envelope</h2>'+btn('close','x','Close')+'</div><div class="fold-steps">'+steps.map(([title,text],i)=>'<div>'+drawing(i)+'<div><h3>'+(i+1)+'. '+title+'</h3><p>'+text+'</p></div></div>').join('')+'</div>'
 modal.showModal()
}

