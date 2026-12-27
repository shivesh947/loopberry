// Locks only affect Random. Direct edits stay available, including on
// locked layers. Added items carry their own lock when neighbours are deleted.
const cardLayers={shape:'Card shape',paper:'Paper colour',pattern:'Paper pattern',accent:'Accent colour',ink:'Text colour',border:'Stitching'}
const textParts=['title','hello','sub']
function layerKeys(index){return [...Object.keys(cardLayers),...Object.keys(presetLabels[index])]}
function lockItem(card,key){
 if(key.startsWith('extra-'))return card.extras[+key.slice(6)]
 if(key.startsWith('box-'))return card.boxes[+key.slice(4)]
}
function isFixed(card,key){
 const item=lockItem(card,key)
 return item?!!item.locked:!!card.locks?.includes(key)
}
function targetsFor(card,index,group){
 const extra=(card.extras||[]).map((_,i)=>'extra-'+i)
 if(group==='decorations')return [...extra,...Object.keys(presetLabels[index]).filter(key=>key.startsWith('detail')||key.startsWith('theme')||key==='ball')]
 return [...layerKeys(index),...extra,...(card.boxes||[]).map((_,i)=>'box-'+i)]
}
function groupFixed(card,index,key){
 return targetsFor(card,index,key).every(k=>isFixed(card,k))
}
function lockButton(key,name,caption=''){
 const group=key==='all'||key==='decorations'
 const locked=group?groupFixed(c(),active,key):isFixed(c(),key)
 const label=(locked?'Unlock ':'Lock ')+name+' for Random'
 return '<button class="random-lock '+(caption?'label-lock':'plain')+'" data-fix="'+key+'" aria-pressed="'+locked+'" title="'+label+'" aria-label="'+label+'">'+icons[locked?'lock-keyhole':'lock-keyhole-open']+(caption?'<span>'+(locked?'Unlock ':'Lock ')+caption+'</span>':'')+'</button>'
}
function lockPanel(){
 return '<div class="between"><h2>Layers</h2>'+lockButton('all','all layers','all')+btn('close-inspector','x','Close layers')+'</div>'+
 '<p class="lock-note">Locks keep layers on this card fixed during Random. You can still edit them by hand.</p>'+
 '<div class="lock-list">'+Object.entries(cardLayers).map(([key,name])=>'<div class="between"><span>'+name+'</span>'+lockButton(key,name)+'</div>').join('')+'</div>'+
 '<div class="between lock-actions">'+lockButton('decorations','decorations','decorations')+'</div>'
}
function toggleLock(key,scope){
 const card=c(),group=key==='all'||key==='decorations'
 const keys=group?targetsFor(card,active,key):[key]
 const next=!keys.every(k=>isFixed(card,k))
 record()
 const flags=new Set(card.locks)
 for(const k of keys){
  const item=lockItem(card,k)
  if(item){
   if(next)item.locked=true
   else delete item.locked
  }else if(next)flags.add(k)
  else flags.delete(k)
 }
 if(flags.size)card.locks=[...flags]
 else delete card.locks
 render()
 scope.querySelector('[data-fix="'+key+'"]')?.focus({preventScroll:true})
}
function readLocks(raw,card,index){
 const keys=layerKeys(index)
 if(raw.locks!==undefined){
  expectValue(Array.isArray(raw.locks)&&raw.locks.length<=keys.length&&raw.locks.every(k=>keys.includes(k)))
  card.locks=[...new Set(raw.locks)]
 }
 if(raw.layerTints!==undefined){
  expectValue(object(raw.layerTints))
  card.layerTints={}
  for(const [key,color] of Object.entries(raw.layerTints)){
   expectValue(keys.includes(key)&&typeof color==='string'&&/^#[a-f0-9]{6}$/i.test(color))
   card.layerTints[key]=color
  }
 }
 if(raw.layerThemes!==undefined){
  expectValue(object(raw.layerThemes))
  card.layerThemes={}
  for(const [key,theme] of Object.entries(raw.layerThemes)){
   expectValue(['theme','theme2'].includes(key)&&keys.includes(key)&&whole(theme,0,themeCatalog.length-1))
   card.layerThemes[key]=theme
  }
 }
}
function readItemLock(raw,clean){
 if(raw.locked!==undefined){
  expectValue(typeof raw.locked==='boolean')
  if(raw.locked)clean.locked=true
 }
}
function tintSource(key,index){
 if(textParts.includes(key))return 'ink'
 if(key==='ball'&&index===1)return 'knit'
 return 'accent'
}
function layerTint(card,key,fallback){return card.layerTints?.[key]??fallback}
function layerMotif(card,key='theme'){
 return motif({...card,theme:card.layerThemes?.[key]??card.theme,accent:layerTint(card,key,card.accent)})
}
// Preserve a layer's own colour and motif independently of the shared palette.
function preserveLockedArt(card,index){
 const tints={},themes={}
 for(const key of ['pattern','border',...Object.keys(presetLabels[index])]){
  if(!isFixed(card,key)||key==='girl')continue
  tints[key]=layerTint(card,key,card[tintSource(key,index)])
  if(key.startsWith('theme'))themes[key]=card.layerThemes?.[key]??card.theme
 }
 if(Object.keys(tints).length)card.layerTints=tints
 else delete card.layerTints
 if(Object.keys(themes).length)card.layerThemes=themes
 else delete card.layerThemes
}
function manualStyle(card,index,field){
 if(['theme','initial','linked'].includes(field)||isMotifOption(field))delete card.layerThemes
 if(!card.layerTints)return
 const fields=field==='palette'?['ink','accent']:field==='linked'?['accent']:[field]
 for(const key of Object.keys(card.layerTints))if(fields.includes(tintSource(key,index)))delete card.layerTints[key]
 if(!Object.keys(card.layerTints).length)delete card.layerTints
}
function shuffleCard(card,index,style){
 const {heading,border,matched}=style
 const fixed=k=>isFixed(card,k)
 if(groupFixed(card,index,'all'))return
 preserveLockedArt(card,index)
 if(!fixed('accent'))card.accent=style.accent
 if(!fixed('ink'))card.ink=style.ink
 if(!fixed('paper'))card.paper=tint(style.paper,matched ? .25 : [0,.69,.32,.32][index])
 if(!fixed('pattern'))card.pattern=style.pattern
 if(!fixed('border'))card.border=border
 if(!fixed('title'))card.font=heading
 for(const key of ['hello','sub']){
  if(key in card&&!fixed(key))(card.layerFonts??={})[key]=heading
 }
 // Stable layer keys retain the existing positions, visibility and per-item locks.
 for(const [n] of detailLabels[index].entries()){
  const key='detail'+n
  if(!fixed(key))(card.detailKinds??={})[key]=style.details[n%style.details.length]
 }
 if(card.theme<2&&!Object.keys(presetLabels[index]).filter(k=>k.startsWith('theme')).every(fixed))card.theme=style.theme
 // Keep text, item positions, dimensions and holes unchanged. If the outline
 // changes, avoid clipping custom artwork or shifting a locked preset.
 const contentLocked=Object.keys(presetLabels[index]).some(fixed)
 if(index!==3&&!fixed('shape')){
  const plain=['Rounded','Square']
  const custom=card.extras?.length||card.boxes?.length||card.moves
  const options=contentLocked||custom||card.holes||index===0
   ?(plain.includes(card.shape)?plain:[]):index===1?plain:['Rounded','Square','Scallop','Oval']
  const other=options.filter(s=>s!==card.shape)
  const choice=matched?style.shape:other.length?pick(other):null
  if(other.includes(choice)&&!(card.shape==='Square'&&custom))card.shape=choice
 }
 if(index===1&&!fixed('girl')){
  const fixedYarn=fixed('ball')&&card.ball
  if(!fixedYarn||card.pose>1){
   card.knit=matched?card.accent:style.knit
   card.pose=pick(makerPoses.map((_,i)=>i).filter(p=>p!==card.pose&&(!fixedYarn||p>1)))
  }
 }
 for(const item of card.extras||[])if(!isImage(item)&&!item.locked&&!fixed('accent')){
  const base=stickers[item.type].color
  item.color=blendAccent(base,card.accent)
 }
 for(const box of card.boxes||[])if(!box.locked){
  box.color=card.ink
  box.font=heading
 }
}
function blendAccent(base,accent){
 const hex=(s,i)=>parseInt(s.slice(i,i+2),16)
 return '#'+[1,3,5].map(i=>Math.round(.55*hex(base,i)+.45*hex(accent,i)).toString(16).padStart(2,'0')).join('')
}
