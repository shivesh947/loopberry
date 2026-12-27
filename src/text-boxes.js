const boxLimits={size:[4,48],width:[15,94],spacing:[100,200],x:[-48,48],y:[-48,48]}
const alignments=['left','center','right']
const maxBoxes=12
let inspector=null
const presetLabels=[
 {title:'Brand name',sub:'Quote',ball:'Yarn',theme:'Theme art'},
 {title:'Back card message',girl:'Maker illustration',ball:'Yarn',theme:'Left motif',theme2:'Right motif'},
 {hello:'Greeting',title:'Headline',sub:'Message',ball:'Yarn',theme:'Theme art'},
 {title:'Brand name',sub:'Quote',ball:'Yarn',theme:'Envelope motif'}
]
const detailLabels=[
 ['Left flower','Right flower','Top sparkle','Bottom sparkle','Left heart','Right heart','Small sparkle','Small heart'],
 ['Left flower','Top sparkle','Right sparkle','Top heart','Right heart','Left sparkle','Bottom flower'],
 ['Left heart','Right heart','Right sparkle','Left sparkle'],
 ['Top flower','Bottom flower','Left sparkle','Right sparkle','Top heart','Bottom heart']
]
detailLabels.forEach((items,i)=>items.forEach((name,n)=>presetLabels[i]['detail'+n]=name))
function readBoxes(list){
 expectValue(Array.isArray(list)&&list.length<=maxBoxes)
 return list.map(box=>{
  expectValue(object(box)&&typeof box.text==='string'&&box.text.length<=500&&!/[\x00-\x08\x0b-\x1f]/.test(box.text))
  expectValue(fontList.includes(box.font)&&alignments.includes(box.align))
  expectValue(typeof box.color==='string'&&/^#[a-f\d]{6}$/i.test(box.color))
  const value={text:box.text,color:box.color,font:box.font,align:box.align}
  for(const [key,range] of Object.entries(boxLimits)){
   expectValue(whole(box[key],...range))
   value[key]=box[key]
  }
  readItemLock(box,value)
  return value
 })
}
function wrapLines(text,width){
 const lines=[]
 for(const paragraph of text.split('\n')){
  let pending=''
  for(const word of paragraph.split(/\s+/)){
   if(!word)continue
   const next=pending?pending+' '+word:word
   if(measure.measureText(next).width<=width){pending=next;continue}
   if(pending)lines.push(pending)
   pending=''
   for(const letter of word){
    if(pending&&measure.measureText(pending+letter).width>width){lines.push(pending);pending=''}
    pending+=letter
   }
  }
  lines.push(pending)
 }
 return lines
}
function drawBoxes(card,w,h,interactive){
 return (card.boxes||[]).map((box,i)=>{
  const width=w*box.width/100
  const leading=box.spacing/100
  const anchor={left:'start',center:'middle',right:'end'}[box.align]
  measure.font='100px '+box.font
  let fontSize=Math.min(box.size*254/72,width*.85)
  let lines=wrapLines(box.text,width*100/fontSize)
  const maxHeight=h*(card.shape==='Heart'?.52:['Scallop','Oval'].includes(card.shape)?.66:.83)
  if(fontSize*leading*lines.length>maxHeight){
   let min=0,max=fontSize
   for(let n=0;n<10;n++){
    const mid=(min+max)/2
    const candidate=wrapLines(box.text,width*100/mid)
    if(mid*leading*candidate.length>maxHeight)max=mid
    else{min=mid;lines=candidate}
   }
   fontSize=min
  }
  const pitch=fontSize*leading,height=pitch*lines.length
  const offset={left:-width/2,center:0,right:width/2}[box.align]
  const x=w*box.x/100,y=Math.max(-h*.47+height/2,Math.min(h*.47-height/2,h*box.y/100))
  const selection=interactive?'<rect x="'+(-width/2)+'" y="'+(-height/2)+'" width="'+width+'" height="'+height+'" fill="none" vector-effect="non-scaling-stroke"/>':''
  const rows=lines.map((line,n)=>'<tspan x="'+offset+'" y="'+((n-(lines.length-1)/2)*pitch)+'">'+esc(line)+'</tspan>').join('')
  return '<g data-box="'+i+'" transform="translate('+x+' '+y+')">'+selection+'<text fill="'+box.color+'" font-family="'+box.font+'" font-size="'+fontSize+'" text-anchor="'+anchor+'" dominant-baseline="central">'+rows+'</text></g>'
 }).join('')
}
function visiblePreset(key){
 const card=c()
 if(card.removed?.includes(key))return false
 if(key.startsWith('detail'))return card.deco
 if(key.startsWith('theme'))return card.icon
 if(['girl','ball'].includes(key))return key==='girl'?card.person:card.ball
 return !!card[key]
}
function restorePreset(key){
 const card=c()
 if(card.removed)card.removed=card.removed.filter(k=>k!==key)
 if(key.startsWith('detail'))card.deco=true
 else if(key.startsWith('theme'))card.icon=true
 else if(key==='girl')card.person=true
 else if(key==='ball')card.ball=true
 else if(!card[key])card[key]=defaults[active][key]
}
function changePreset(key){
 record()
 if(visiblePreset(key)){
  const card=c()
  if(key==='girl')card.person=false
  else if(key==='ball')card.ball=false
  else (card.removed??=[]).push(key)
 }else restorePreset(key)
 inspector='layers'
 render()
}
function clearPresets(){
 record()
 const card=c()
 card.removed=Object.keys(presetLabels[active]).filter(key=>!['girl','ball'].includes(key))
 if('person' in card)card.person=false
 card.deco=card.icon=card.ball=false
 if(card.boxes?.length===1)card.boxes[0].x=card.boxes[0].y=0
 render()
}
function addBox(source){
 const card=c(),count=card.boxes?.length||0
 if(count>=maxBoxes){toast('This card already has 12 text boxes.');return}
 record()
 const round=['Heart','Oval','Scallop'].includes(card.shape)
 const occupied=Object.keys(presetLabels[active]).some(visiblePreset)
 const box={text:'Your text',font:'Fredoka',color:card.ink,size:Math.round(Math.min(12,Math.max(6,Math.min(card.w,card.h)*.18))),align:'center',spacing:128,width:round?57:active===0?54:78,x:0,y:occupied?[-33,-30,36,22][active]:0}
 if(source){Object.assign(box,source);box.y+=box.y>29?-10:10}
 else if(count)box.y=[12,-12,22,-22,0][(count-1)%5]
 card.boxes??=[]
 card.boxes.push(box)
 chooseExtra(-1,false)
 inspector=count
 board()
 showInspector()
 $('#box-content').focus({preventScroll:true})
 $('#box-content').select()
}
function removeBox(index){
 if(!c().boxes?.[index])return
 record()
 c().boxes.splice(index,1)
 if(!c().boxes.length)delete c().boxes
 inspector='layers'
 render()
}
function boxPanel(box){
 const range=(key,label,unit='%')=>field(label,'<input type="range" data-box-key="'+key+'" min="'+boxLimits[key][0]+'" max="'+boxLimits[key][1]+'" value="'+box[key]+'">',counter('box-'+key,box[key]+unit))
 return '<div class="between"><h2>Text box '+(inspector+1)+'</h2><div class="row">'+lockButton('box-'+inspector,'text box')+btn('duplicate-box','copy-plus','Duplicate text box')+btn('delete-box','trash-2','Delete text box')+btn('close-inspector','x','Close text editor')+'</div></div>'+
 field('Text','<textarea id="box-content" rows="5" maxlength="500" data-box-key="text" placeholder="Your text">'+esc(box.text)+'</textarea>',counter('box-text',box.text.length+'/500'))+clearButton()+
 '<div class="box-format row"><select aria-label="Text box font" data-box-key="font">'+options(fontList,box.font)+'</select>'+
 '<label class="picker"><span class="chip" style="background:'+box.color+'"></span><input type="color" aria-label="Text box colour" data-box-key="color" value="'+box.color+'"></label>'+
 alignments.map(align=>'<button class="plain" title="Align '+align+'" aria-label="Align '+align+'" aria-pressed="'+(align===box.align)+'" data-align="'+align+'">'+icons['align-'+align]+'</button>').join('')+'</div>'+
 grid(2,range('size','Size',' pt')+range('width','Width'))+
 range('spacing','Line spacing')+
 grid(2,range('x','Horizontal')+range('y','Vertical'))
}
function clearButton(){
 return Object.keys(presetLabels[active]).some(visiblePreset)?'<button class="clear-presets">'+icons['trash-2']+'Clear preset content</button>':''
}
function layerPanel(){
 const boxes=(c().boxes||[]).map((box,i)=>'<div class="layer-row"><button data-edit-box="'+i+'">'+icons.type+'<span>'+esc(box.text.trim()||'Text box '+(i+1))+'</span></button>'+lockButton('box-'+i,'text box '+(i+1))+'<button class="plain" data-remove-box="'+i+'" title="Remove text box '+(i+1)+'">'+icons['trash-2']+'</button></div>').join('')
 const extras=(c().extras||[]).map((item,i)=>'<div class="layer-row"><button data-edit-extra="'+i+'">'+svg(drawing(item))+'<span>'+esc(assetName(item))+'</span></button>'+lockButton('extra-'+i,item.type+' '+(i+1))+'<button class="plain" data-remove-extra="'+i+'" title="Remove '+item.type+'">'+icons['trash-2']+'</button></div>').join('')
 const presets=Object.entries(presetLabels[active]).map(([key,name])=>{
  const kind=c().detailKinds?.[key]
  if(kind)name=name.split(' ')[0]+' '+kind.toLowerCase()
  const shown=visiblePreset(key)
  const text=['title','sub','hello'].includes(key)
  return '<div class="layer-row '+(shown?'':'off')+(key===inspector?' chosen':'')+'" data-layer="'+key+'"><button data-inspect="'+key+'">'+icons[text?'type':'image']+'<span>'+esc(text&&c()[key]?c()[key]:name)+'</span></button>'+lockButton(key,name)+'<button class="plain" data-toggle-part="'+key+'" title="'+(shown?'Remove ':'Restore ')+name+'">'+icons[shown?'trash-2':'rotate-ccw']+'</button></div>'
 }).join('')
 return lockPanel()+boxes+extras+'<h3>Preset content</h3>'+presets+clearButton()
}
function highlightLayer(){
 document.querySelectorAll('.picked-layer').forEach(el=>el.classList.remove('picked-layer'))
 if(inspector===null||inspector==='layers')return
 const attr=typeof inspector==='number'?'data-box':'data-part'
 document.querySelectorAll('.selected ['+attr+'="'+inspector+'"]').forEach(node=>node.classList.add('picked-layer'))
}
function showInspector(reset=true){
 const panel=$('#inspector'),scroll=panel.scrollTop
 if(typeof inspector==='number'&&!c().boxes?.[inspector])inspector='layers'
 const closed=inspector===null
 $('#form').hidden=!closed
 panel.hidden=closed
 $('#layers').setAttribute('aria-pressed',String(!closed&&typeof inspector==='string'))
 panel.innerHTML=closed?'':typeof inspector==='number'?boxPanel(c().boxes[inspector]):layerPanel()
 panel.scrollTop=reset?0:scroll
 if(typeof inspector==='number')$('#box-content').value=c().boxes[inspector].text
 const row=panel.querySelector('.chosen')
 if(row&&reset)row.scrollIntoView({block:'nearest'})
 highlightLayer()
}
function inspect(item){
 inspector=item
 $('#msg').textContent=''
 if(selectedExtra!==-1)chooseExtra(-1,false)
 showInspector()
}
function editBox(key,value){
 const box=c().boxes?.[inspector]
 if(!box)return
 record('box-'+active+'-'+inspector+'-'+key)
 box[key]=value
 const count=$('#count-box-'+key)
 if(count)count.textContent=key==='text'?value.length+'/500':value+(key==='size'?' pt':'%')
 board()
}
function bindTextTools(){
 $('#layer-actions').innerHTML=btn('add-box','type','Add text','save-action','Add text')+btn('assets','upload','Upload and reuse assets','','Assets')+btn('layers','layers','Layers','','Layers')+btn('jump-poses','smile','Girl poses','','Poses')
 $('#inspector').oninput=e=>{
  const el=e.target,key=el.dataset.boxKey
  if(!key)return
  if(key==='color')el.previousElementSibling.style.background=el.value
  editBox(key,el.type==='range'?+el.value:el.value)
 }
 $('#inspector').onclick=e=>{
  const button=e.target.closest('button')
  if(!button)return
  const {editBox:box,removeBox:remove,togglePart,align,inspect:part,editExtra,removeExtra}=button.dataset
  if(button.id==='close-inspector')inspect(null)
  else if(button.id==='duplicate-box')addBox(c().boxes[inspector])
  else if(button.id==='delete-box')removeBox(inspector)
  else if(button.matches('.clear-presets'))clearPresets()
  else if(togglePart)changePreset(togglePart)
  else if(box!==undefined)inspect(+box)
  else if(remove!==undefined)removeBox(+remove)
  else if(editExtra!==undefined){inspect(null);chooseExtra(+editExtra)}
  else if(removeExtra!==undefined){selectedExtra=+removeExtra;deleteExtra();chooseExtra(-1,false);showInspector(false)}
  else if(align){editBox('align',align);showInspector(false)}
  else if(part){
   if(!visiblePreset(part))changePreset(part)
   if(['title','sub','hello'].includes(part)){
    inspect(null)
    const input=$('#form [data-k="'+part+'"]')
    input.closest('details').open=true
    input.focus()
    input.select()
   }else inspect(part)
  }
 }
}
