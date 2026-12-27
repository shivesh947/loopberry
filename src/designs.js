const archivePrefix='loopberry.saved.'
const draftKey='loopberryV1'
let lastDraft=''
const designFormat='Loopberry Studio'
const defaultJobs={paper:'A4',orientation:'Portrait',margin:8,gap:4,qty:[1,1,1,1],marks:true,arrange:true,turns:true}
const fontList=['Pacifico','Fredoka','Caveat','Lobster','Nunito']
const shapeList=['Square','Rounded','Oval','Scallop','Heart']
const paperList=['A4','A3','A5','US Letter']
const orientationList=['Portrait','Landscape']
const units={mm:1,cm:10,in:25.4}
const ranges={tab:[6,14],flap:[20,45],w:[15,400],h:[15,400],theme:[0,themeCatalog.length-1],pose:[0,makerPoses.length-1],look:[0,2],size:[55,140],scale:[45,145],area:[20,90],tx:[-38,38],ty:[-41,41],x:[-35,35],y:[-35,35]}
const inRange=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
const whole=(v,min,max)=>Number.isInteger(v)&&inRange(v,min,max)
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
function expectValue(valid){
 if(!valid)throw new Error('Invalid design')
}
function readCard(raw,index){
 expectValue(object(raw))
 const card={}
 for(const [key,example] of Object.entries(defaults[index])){
  const value=raw[key]
  expectValue(typeof value===typeof example)
  if(typeof value==='number'){
   expectValue((key==='w'||key==='h'?inRange:whole)(value,...ranges[key]))
  }else if(key==='font')expectValue(fontList.includes(value))
  else if(key==='shape')expectValue(index===3?value==='Square':shapeList.includes(value))
  else if(key==='lid')expectValue(flapShapes.includes(value))
  else if(key==='initial')expectValue(/^[A-Z]?$/.test(value))
  else if(['title','sub','hello'].includes(key)){
   const max=key==='sub'?55:index===1?35:24
   expectValue(value.length<=max&&!/[\x00-\x1f]/.test(value))
  }else if(typeof value==='string')expectValue(/^#[a-f\d]{6}$/i.test(value))
  card[key]=value
 }
 if(index===3)expectValue(card.w>=35&&card.h>=35&&!card.holes)
 // Recognize only the old default credit in drafts and imported designs.
 if(index===1&&/^made\s+by\s+(?:aadhya|adhya|adhaya|aadhaya)$/i.test(card.title.trim()))card.title=backMessages[0]
 if(index===0&&raw.logoColor!==undefined){
  expectValue(typeof raw.logoColor==='string'&&/^#[a-f0-9]{6}$/i.test(raw.logoColor))
  card.logoColor=raw.logoColor
 }
 for(const {key,draw} of motifOptions){
  if(raw[key]===undefined)continue
  expectValue(typeof raw[key]==='string'&&Object.hasOwn(draw,raw[key]))
  card[key]=raw[key]
 }
 if(raw.pattern!==undefined){
  expectValue(paperPatterns.includes(raw.pattern))
  card.pattern=raw.pattern
 }
 if(raw.detailKinds!==undefined){
  expectValue(object(raw.detailKinds))
  card.detailKinds={}
  for(const [key,type] of Object.entries(raw.detailKinds)){
   expectValue(key.startsWith('detail')&&Object.hasOwn(presetLabels[index],key)&&typeof type==='string'&&Object.hasOwn(stickers,type))
   card.detailKinds[key]=type
  }
 }
 if(raw.layerFonts!==undefined){
  expectValue(object(raw.layerFonts))
  card.layerFonts={}
  for(const [key,font] of Object.entries(raw.layerFonts)){
   expectValue(['sub','hello'].includes(key)&&Object.hasOwn(presetLabels[index],key)&&fontList.includes(font))
   card.layerFonts[key]=font
  }
 }
 if(raw.boxes!==undefined)card.boxes=readBoxes(raw.boxes)
 if(raw.removed!==undefined){
  const parts=presetLabels[index]
  expectValue(Array.isArray(raw.removed)&&raw.removed.length<=Object.keys(parts).length&&raw.removed.every(key=>typeof key==='string'&&Object.hasOwn(parts,key)))
  card.removed=raw.removed
 }
 if(raw.extras!==undefined)card.extras=readExtras(raw.extras)
 if(raw.moves!==undefined){
  expectValue(object(raw.moves))
  card.moves={}
  for(const [key,point] of Object.entries(raw.moves)){
   expectValue(/^(?:ball|title|hello|sub|theme|item\d{1,2})$/.test(key))
   expectValue(Array.isArray(point)&&point.length===2&&point.every(n=>inRange(n,-90,90)))
   card.moves[key]=point
  }
 }
 readLocks(raw,card,index)
 return card
}
function readDesign(data){
 expectValue(object(data)&&Array.isArray(data.cards)&&[3,4].includes(data.cards.length))
 expectValue(typeof data.linked==='boolean'&&typeof data.unit==='string'&&Object.hasOwn(units,data.unit))
 const {paper,orientation,margin,gap,marks,qty,arrange=defaultJobs.arrange,turns=true}=data.jobs
 expectValue(typeof arrange==='boolean'&&typeof turns==='boolean')
 expectValue(paperList.includes(paper)&&orientationList.includes(orientation))
 expectValue(whole(margin,0,40)&&whole(gap,2,40)&&typeof marks==='boolean')
 expectValue(Array.isArray(qty)&&[3,4].includes(qty.length)&&qty.every(n=>whole(n,0,50)))
 const mask=data.included??defaultItems
 expectValue(Array.isArray(mask)&&mask.length===4&&mask.every(v=>typeof v==='boolean')&&mask.some(Boolean))
 const pieces=data.cards.map(readCard)
 if(pieces.length===3)pieces.push(structuredClone(defaults[3]))
 const widthsLinked=data.widthsLinked??(pieces[0].w===pieces[1].w)
 expectValue(typeof widthsLinked==='boolean'&&(!widthsLinked||pieces[0].w===pieces[1].w))
 return {cards:pieces,linked:data.linked,widthsLinked,unit:data.unit,jobs:{paper,orientation,margin,gap,qty:qty.length===3?[...qty,1]:qty,marks,arrange,turns},included:[...mask],assets:readAssets(data.assets??[],pieces)}
}
function readBackup(raw){
 const data=JSON.parse(raw)
 expectValue(data.format===designFormat&&data.version===1&&whole(data.savedAt,0,8640000000000000))
 return {format:designFormat,version:1,savedAt:data.savedAt,...readDesign(data)}
}
function currentDesign(){return {cards,linked,widthsLinked,unit,jobs,included,assets:uploadedAssets}}
// Keep immutable image data shared across undo steps.
function historyState(){
 const {assets,...state}=currentDesign()
 return {...structuredClone(state),assets}
}
function applyDesign(data){
 inspector=null
 selectedExtra=-1
 cards=data.cards
 uploadedAssets=data.assets??[]
 unit=data.unit
 linked=data.linked
 widthsLinked=data.widthsLinked
 jobs=data.jobs
 included=data.included??[...defaultItems]
 if(!included[active])active=included.indexOf(true)
}
function autosaveStatus(message,failed=false){
 const status=$('#autosave-status')
 status.textContent=message
 status.classList.toggle('failed',failed)
 $('#open-design').title='Open design · '+message
 const note=$('.autosave-note')
 if(note){
  note.textContent=message
  note.classList.toggle('failed',failed)
 }
}
function recoverDraft(){
 try{
  const raw=localStorage.getItem(draftKey)
  if(!raw)return
  const data=JSON.parse(raw)
  if(!data.jobs)data.jobs=structuredClone(defaultJobs)
  // Switch existing drafts to the new default once, then respect opting out.
  if(data.draftVersion!==2)data.jobs.arrange=true
  const back=data.cards[1]
  if(!back.knit)back.knit=back.accent===palettes[0][0]?defaults[1].knit:back.accent
  applyDesign(readDesign(data))
  if(whole(data.active,0,3)&&included[data.active])active=data.active
  if(inRange(data.zoom,.5,2.5))zoom=data.zoom
  lastDraft=raw
  autosaveStatus('Draft saved locally')
 }catch{
  storage=false
  autosaveStatus('Draft unavailable',true)
  toast('Could not read the draft. Use Open design to restore a backup.')
 }
}
function save(){
 if(!storage)return
 try{
  const draft=JSON.stringify({...currentDesign(),draftVersion:2,active,zoom})
  if(lastDraft===draft)return
  localStorage.setItem(draftKey,draft)
  lastDraft=draft
  if($('#autosave-status').textContent!=='Draft saved locally')autosaveStatus('Draft saved locally')
 }catch{
  if(!$('#autosave-status').classList.contains('failed'))toast('Autosave unavailable. Save design to download a copy.')
  autosaveStatus('Autosave unavailable',true)
 }
}
function makeBackup(){
 return {format:designFormat,version:1,savedAt:Date.now(),...currentDesign()}
}
function designTitle(data){
 const header=data.cards[0]
 const group=themeCatalog[header.theme]
 const theme=group?.name?(header[group.key]||group.first):header.theme===2?(header.initial||'Letter'):themeNames[header.theme]
 return (header.title.trim()||'Loopberry')+' · '+theme
}
function downloadFile(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download=name
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function exportDesign(data){
 const name=designTitle(data).replace(/[^a-z0-9_-]+/gi,'-').replace(/^-+|-+$/g,'')||'Loopberry'
 const date=new Date(data.savedAt).toISOString().replace(/[:.]/g,'-')
 downloadFile(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),name+'-'+date+'.loopberry.json')
}
function storeCopy(data,recovery=false){
 try{
  const key=archivePrefix+data.savedAt+'-'+Math.random().toString(36).slice(2)
  localStorage.setItem(key,JSON.stringify({...data,recovery}))
  return true
 }catch{return false}
}
function saveDesign(){
 const data=makeBackup()
 const saved=storeCopy(data)
 if(saved)save()
 try{
  exportDesign(data)
  toast(saved?'Saved in this browser. Backup download started.':'Browser storage unavailable. Keep the downloaded backup.')
 }catch{
  toast(saved?'Saved in this browser. Retry the download in Open design.':'Save failed. Check browser storage and downloads.')
 }
}
function localCopies(){
 const copies=[]
 for(const key of Object.keys(localStorage)){
  if(!key.startsWith(archivePrefix))continue
  const raw=localStorage.getItem(key)
  try{copies.push({key,data:readBackup(raw),recovery:JSON.parse(raw).recovery===true})}catch{}
 }
 return copies.sort((a,b)=>b.data.savedAt-a.data.savedAt)
}
function restoreDesign(data,template=false){
 const before=snap()
 const next=readDesign(data)
 let protectedCopy=false
 if(JSON.stringify(next)!==before){
  try{protectedCopy=localCopies().some(item=>JSON.stringify(readDesign(item.data))===before)}catch{}
  const emptyStart=template&&!hasDraft()
  if(!protectedCopy&&!emptyStart)protectedCopy=storeCopy(makeBackup(),true)
  if(!emptyStart&&!protectedCopy&&!confirm('There is no room for a recovery copy. Open this design anyway? Choose Cancel to download the current design first.'))return
  record()
  applyDesign(next)
  zoom=1
  if(template)active=included.indexOf(true)
  if(!onHome()){render(true);bringIntoView()}
  $('#scroll').scrollTo(0,0)
 }
 modal.close()
 if(onHome())showStudio()
 toast(protectedCopy?'Your previous design is in Open design.':template?'Template opened.':'Design opened.')
}
function openDesignMenu(){
 modal.innerHTML='<div class="library"><div class="between"><h2>Open design</h2>'+btn('close','x','Close')+'</div>'+
 '<button class="upload" id="upload-design">'+icons.upload+'Upload design <small>.loopberry.json</small></button>'+
 '<input hidden id="design-file" type="file" accept=".json,application/json"><p id="import-error" role="alert"></p>'+
 '<h3>Saved in this browser</h3><p class="subtle autosave-note"></p><div id="copies"></div></div>'
 const list=$('#copies'),input=$('#design-file'),error=$('#import-error')
 const status=$('#autosave-status')
 autosaveStatus(status.textContent,status.classList.contains('failed'))
 const draw=()=>{
  list.replaceChildren()
  let copies
  try{copies=localCopies()}catch{list.innerHTML='<p class="subtle">Browser storage unavailable.</p>';return}
  if(!copies.length)list.innerHTML='<p class="subtle">No saved designs yet.</p>'
  copies.forEach(({data,key,recovery},i)=>{
   const row=document.createElement('div')
   const title=designTitle(data)
   const date=new Date(data.savedAt).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'medium'})
   row.className='saved-row'
   row.innerHTML='<button class="saved-open" title="Open design"><span class="mini">'+art(data.cards[0],0,'saved'+i,false,false,data.assets)+'</span><span class="save-info"><strong>'+esc(title)+'</strong><small>'+(recovery?'Recovery copy · ':'')+esc(date)+'</small></span></button>'+
    btn('export-'+i,'download','Export design')+btn('remove-'+i,'trash-2','Delete saved copy')
   row.querySelector('.saved-open').onclick=()=>restoreDesign(data)
   row.querySelector('#export-'+i).onclick=()=>exportDesign(data)
   row.querySelector('#remove-'+i).onclick=()=>{
    if(!confirm('Delete the saved copy of '+title+' from '+date+'?'))return
    try{localStorage.removeItem(key);draw()}catch{error.textContent='Could not delete this copy.'}
   }
   list.append(row)
  })
 }
 if(onHome()&&hasDraft()){
  const draft=document.createElement('button')
  draft.className='draft-shortcut'
  draft.innerHTML='<span>'+art(cards[0],0,'library-draft')+'</span>Continue current draft'
  draft.onclick=()=>{modal.close();showStudio()}
  list.before(draft)
 }
 draw()
 $('#upload-design').onclick=()=>input.click()
 input.onchange=async()=>{
  const file=input.files[0]
  if(!file)return
  input.value=''
  error.textContent=''
  try{
   expectValue(file.size<=libraryLimit+1024*1024)
   const data=readBackup(await file.text())
   if(input.isConnected&&modal.open)restoreDesign(data)
  }catch{
   error.textContent='Choose a valid Loopberry design backup (.loopberry.json). Your current design is unchanged.'
  }
 }
 modal.showModal()
}
