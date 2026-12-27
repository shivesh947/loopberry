// Each design owns its library. Repeated placements only store the image ID.
let uploadedAssets=[]
const assetCountLimit=32,assetLengthLimit=512*1024,libraryLimit=2*1024*1024
const assetFor=(item,library=uploadedAssets)=>library.find(image=>image.id===item.assetId)
const assetBytes=list=>list.reduce((sum,image)=>sum+image.data.length,0)
const isImage=item=>item.type==='Image'
const assetName=item=>isImage(item)?assetFor(item).name:item.type

// SVGs are handled as isolated image resources, never inserted as document
// markup. Only self-contained, static drawings can stay in vector form.
function checkVector(text){
 const reject=()=>{throw Error('Use a static SVG with embedded graphics, or save it as a PNG.')}
 if(/<!ENTITY|<\?xml-stylesheet/i.test(text))reject()
 const doc=new DOMParser().parseFromString(text,'image/svg+xml')
 if(doc.documentElement.localName!=='svg'||doc.documentElement.namespaceURI!=='http://www.w3.org/2000/svg'||doc.querySelector('parsererror'))reject()
 const external=value=>/\\|@import|url\s*\(\s*['"]?\s*(?![ #'"]|data:(?:font\/woff2?|image\/(?:png|jpeg|webp));base64,)/i.test(value)
 for(const el of doc.querySelectorAll('*')){
  if(/^(script|foreignobject|iframe|object|embed|animate.*|set|discard)$/i.test(el.localName))reject()
  if(el.localName==='style'&&external(el.textContent))reject()
  for(const attr of el.attributes){
   if(/^on/i.test(attr.localName)||external(attr.value))reject()
   if(/^(src|href|base)$/i.test(attr.localName)&&!/^#|^data:image\/(png|jpeg|webp);base64,/i.test(attr.value))reject()
  }
 }
}
function readAssets(list,cards){
 expectValue(Array.isArray(list)&&list.length<=assetCountLimit)
 const ids=new Set()
 const library=list.map(({id,name,ratio,data})=>{
  expectValue(whole(id,1,1000000)&&!ids.has(id))
  ids.add(id)
  expectValue(typeof name==='string'&&name.length>0&&name.length<=90&&!/[\x00-\x1F]/.test(name))
  expectValue(inRange(ratio,.001,1000)&&typeof data==='string'&&data.length<=assetLengthLimit)
  expectValue(/^data:image\/(?:png|jpeg|webp|svg\+xml);base64,[a-zA-Z0-9+/]+=*$/.test(data))
  const bytes=atob(data.slice(data.indexOf(',')+1))
  if(data.startsWith('data:image/svg+xml;'))checkVector(new TextDecoder().decode(Uint8Array.from(bytes,c=>c.charCodeAt(0))))
  else if(data.startsWith('data:image/png;'))expectValue(bytes.startsWith('\x89PNG\r\n\x1a\n'))
  else if(data.startsWith('data:image/jpeg;'))expectValue(bytes.startsWith('\xff\xd8\xff'))
  else expectValue(bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP')
  return {id,name,ratio,data}
 })
 expectValue(assetBytes(library)<=libraryLimit)
 for(const card of cards)for(const item of card.extras||[])if(isImage(item))expectValue(ids.has(item.assetId))
 return library
}
function drawing(item,assets=uploadedAssets){
 if(!isImage(item))return stickers[item.type].draw(item.color)
 const {data,ratio}=assetFor(item,assets)
 const w=100*Math.min(1,ratio),h=100*Math.min(1,1/ratio)
 return '<image x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" href="'+data+'" opacity="'+item.opacity/100+'" preserveAspectRatio="xMidYMid meet"/>'
}
function fileData(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=()=>reject(Error('Could not read that file.'))
  reader.readAsDataURL(file)
 })
}
function rasterData(image){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const w=image.naturalWidth,h=image.naturalHeight
 for(let factor=Math.min(1,1600/Math.max(w,h));;factor*=.75){
  canvas.width=Math.max(1,Math.round(w*factor))
  canvas.height=Math.max(1,Math.round(h*factor))
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(image,0,0,canvas.width,canvas.height)
  // Keep logos lossless when small, and transparency when resizing photos.
  for(const mime of ['image/png','image/webp']){
   const data=canvas.toDataURL(mime,.91)
   if(data.startsWith('data:image/')&&data.length<=assetLengthLimit)return data
  }
  if(Math.max(canvas.width,canvas.height)<220)throw Error('Choose a smaller picture.')
 }
}
async function prepareAsset(file){
 if(!file.size||file.size>10*1024*1024)throw Error('Choose a non-empty image up to 10 MB.')
 const mime=file.type||({'jpg':'image/jpeg','jpeg':'image/jpeg','png':'image/png','webp':'image/webp','svg':'image/svg+xml'}[file.name.split('.').pop().toLowerCase()])
 if(!['image/png','image/jpeg','image/webp','image/svg+xml'].includes(mime))throw Error('Choose a PNG, JPG, WebP or SVG file.')
 const vector=mime==='image/svg+xml'
 if(vector)checkVector(await file.text())
 const blob=file.slice(0,file.size,mime)
 const image=new Image(),url=URL.createObjectURL(blob)
 try{
  image.src=url
  try{await image.decode()}catch{throw Error('This image could not be opened. Try another file.')}
  const w=image.naturalWidth,h=image.naturalHeight
  if(!w||!h||!inRange(w/h,.001,1000))throw Error('Check the image dimensions.')
  let data=vector&&file.size<assetLengthLimit*.74?await fileData(blob):null
  if(!data)data=rasterData(image)
  const name=file.name.replace(/[\x00-\x1F]/g,'').trim().slice(0,90)||'Image'
  return {name,data,ratio:w/h}
 }finally{URL.revokeObjectURL(url)}
}
function placeAsset(asset,replace){
 if(!replace&&c().extras?.length>=maxExtras){toast('Remove a decoration to make room for this image.');return}
 const size=active===0?40:25
 const [x,y]=replace?[replace.x,replace.y]:findSpot(size)
 record()
 if(replace)replace.assetId=asset.id
 else{
  const extras=c().extras??=[]
  extras.push({type:'Image',assetId:asset.id,x,y,size,angle:0,opacity:100})
  selectedExtra=extras.length-1
 }
 board()
 chooseExtra(selectedExtra)
 bringIntoView()
}
function openAssets(replace=null,files=null){
 const target=labels[active],action=replace?'Replace image':'Add to '+target.toLowerCase()
 if(!replace)inspect(null)
 modal.innerHTML='<div class="asset-library">'+
  '<div class="between"><h2>My assets</h2>'+btn('close','x','Close assets')+'</div>'+
  '<p>Choose an image for <strong>'+target+'</strong>. You can reuse it on any piece in this design.</p>'+
  '<input type="file" id="asset-file" hidden multiple accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg,.png,.jpg,.jpeg,.webp">'+
  '<button class="drop-zone" id="pick-asset">'+icons.upload+'<strong>Upload images</strong><span>Click or drop PNG, JPG, WebP or SVG files here</span><small>Up to 10 MB each</small></button>'+
  '<div id="asset-status" role="status"></div><div class="between"><h3>In this design</h3><small id="asset-count"></small></div>'+
  '<div id="asset-grid"></div><p class="asset-note">Images stay in your browser and are included in your design backup.</p></div>'
 const input=$('#asset-file'),button=$('#pick-asset'),list=$('#asset-grid'),status=$('#asset-status')
 const current=()=>input.isConnected&&modal.open
 let busy=false
 function place(asset){
  if(busy||!current())return
  modal.close()
  placeAsset(asset,replace)
 }
 function draw(){
  const used=Math.ceil(assetBytes(uploadedAssets)/libraryLimit*100)
  $('#asset-count').textContent=uploadedAssets.length+' / '+assetCountLimit+' · '+used+'% full'
  list.replaceChildren()
  if(!uploadedAssets.length){
   list.innerHTML='<p>Upload one image to place it now, or several to build your library.</p>'
   return
  }
  for(const asset of [...uploadedAssets].reverse()){
   const uses=cards.reduce((n,o)=>n+(o.extras||[]).filter(item=>item.assetId===asset.id).length,0)
   const tile=document.createElement('div')
   tile.className='asset-tile'
   tile.innerHTML='<button class="asset-pick"><img alt=""><span></span><small>'+action+'</small></button>'
   const pick=tile.firstElementChild
   pick.querySelector('img').src=asset.data
   pick.querySelector('span').textContent=asset.name
   pick.title=asset.name
   pick.onclick=()=>place(asset)
   if(uses){
    const badge=document.createElement('span')
    badge.className='asset-uses'
    badge.textContent='Used × '+uses
    badge.title='Remove the image layers before deleting this asset.'
    tile.append(badge)
   }else{
    const remove=document.createElement('button')
    remove.className='plain remove-asset'
    remove.title='Remove '+asset.name+' from library'
    remove.setAttribute('aria-label',remove.title)
    remove.innerHTML=icons['trash-2']
    remove.onclick=()=>{
     if(busy)return
     record()
     uploadedAssets=uploadedAssets.filter(other=>other!==asset)
     board();draw()
     status.textContent='Removed from the library. Undo will bring it back.'
    }
    tile.append(remove)
   }
   list.append(tile)
  }
 }
 async function loadFiles(batch){
  if(busy||!batch.length)return
  busy=button.disabled=true
  list.inert=true
  status.classList.remove('error')
  const additions=[],errors=[]
  let first,bytes=assetBytes(uploadedAssets)
  const ids=new Set(uploadedAssets.map(image=>image.id))
  let next=0
  for(const file of batch.slice(0,assetCountLimit)){
   if(!current())return
   status.textContent='Opening '+file.name+'…'
   try{
    const item=await prepareAsset(file)
    const match=[...uploadedAssets,...additions].find(image=>image.data===item.data)
    if(match){first??=match;continue}
    if(uploadedAssets.length+additions.length>=assetCountLimit||bytes+item.data.length>libraryLimit){
     errors.push('The library is full. Remove unused images or try a smaller file.')
     break
    }
    bytes+=item.data.length
    do{next++}while(ids.has(next))
    const asset={id:next,...item}
    first??=asset
    additions.push(asset)
   }catch(error){errors.push(file.name+' — '+error.message)}
  }
  if(!current())return
  if(batch.length>assetCountLimit)errors.push('Choose up to '+assetCountLimit+' files at once.')
  if(additions.length){
   record()
   uploadedAssets=uploadedAssets.concat(additions)
   board()
  }
  busy=button.disabled=false
  list.inert=false
  draw()
  status.classList.toggle('error',!!errors.length)
  status.textContent=errors.length?errors[0]:'Choose an image below to place it.'
  if(batch.length===1&&first)place(first)
 }
 button.onclick=()=>input.click()
 input.onchange=()=>{const batch=[...input.files];input.value='';loadFiles(batch)}
 const panel=$('.asset-library')
 panel.ondragover=e=>{e.preventDefault();button.classList.add('drag-over')}
 panel.ondragleave=e=>{if(!panel.contains(e.relatedTarget))button.classList.remove('drag-over')}
 panel.ondrop=e=>{e.preventDefault();button.classList.remove('drag-over');loadFiles([...e.dataTransfer.files])}
 draw()
 modal.showModal()
 if(files)loadFiles(files)
}
function bindAssetDrop(){
 const stage=$('#stage')
 stage.ondragover=e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()}
 stage.ondrop=e=>{
  if(!e.dataTransfer.files.length)return
  e.preventDefault()
  if(modal.open)return
  const piece=e.target.closest('.piece')
  if(piece&&+piece.dataset.index!==active)selectCard(+piece.dataset.index)
  openAssets(null,[...e.dataTransfer.files])
 }
}
