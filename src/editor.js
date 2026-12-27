const $=s=>document.querySelector(s)
const palettes=[['#ed7296','#ffe4ec','#872446','Rose'],['#fb9974','#fff0e3','#883b2d','Peach'],['#efb638','#fff6d6','#794128','Honey'],['#79b797','#e0f6eb','#22594a','Mint'],['#73afe5','#e6f5ff','#243f7d','Sky'],['#ad8be1','#f1e7ff','#573684','Lilac']]
const names=['Top header','Back card','Thank you'],labels=['Header','Back card','Thank you']
const defaults=[
 {w:120,h:38,shape:'Rounded',title:'Loopberry',sub:'Little loops, lots of love.',font:'Pacifico'},
 {w:58,h:68,shape:'Rounded',title:backMessages[0],font:'Fredoka',holes:true,person:true,pose:0,hair:'#492c22',knit:'#bf80d7',skin:'#ffca99',look:0,top:false,ty:36,tx:0,area:78,x:0,y:0},
 {w:57,h:57,shape:'Scallop',title:thankYouMessages[0][1],hello:thankYouMessages[0][0],sub:thankYouMessages[0][2],font:'Pacifico'}
].map((o,i)=>({accent:palettes[0][0],paper:['#ffe3ec','#fff8ef','#ffedf3'][i],ink:palettes[0][2],theme:0,initial:'S',border:true,ball:true,icon:true,deco:true,holes:false,size:100,scale:100,...o}))
let cards=structuredClone(defaults),active=0,zoom=1,unit='mm',linked=true,past=[],future=[],last='',stamp=0,timer,storage=true
let jobs=structuredClone(defaultJobs)
const c=()=>cards[active], mobile=()=>innerWidth<=730
const svg=(body,box='-60 -60 120 120')=>`<svg viewBox="${box}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
const btn=(id,icon,title,cls='plain',caption='')=>`<button id="${id}" title="${title}" aria-label="${title}" class="${cls}">${icons[icon]}${caption?'<span>'+caption+'</span>':''}</button>`
$('.brand').innerHTML=loopberryLogo('studio-logo')+'Loopberry'
$('.actions').innerHTML=btn('undo','undo-2','Undo')+btn('redo','redo-2','Redo')+'<div class="divider"></div>'+
 btn('open-design','folder-open','Open design','','Open design')+btn('save-design','save','Save design','save-action','Save design')+
 btn('download','download','Export','','Export')+btn('sheet','printer','Print sheet','primary','Print sheet')
$('#reset').innerHTML=icons['rotate-ccw']
$('#jump-extras').innerHTML=icons.sparkles
const randomButton=$('#random-style')
randomButton.innerHTML=icons['dice-5']
$('.zoom').innerHTML=btn('out','minus','Zoom out')+'<button id="percent" class="plain" title="Fit to workspace"></button>'+btn('in','plus','Zoom in')+'<div class="divider"></div>'+btn('fit','scan','Fit to workspace')
function toast(s){$('#msg').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',4000)}
const snap=()=>JSON.stringify(currentDesign())
function record(key=''){
 if(!key||last!==key||Date.now()-stamp>700){past.push(snap());if(past.length>70)past.shift()}
 future=[];last=key;stamp=Date.now()
}
function historyMove(from,to){
 if(!from.length)return
 to.push(snap());applyDesign(JSON.parse(from.pop()));last='';render()
}

const fmt=n=>+(n/units[unit]).toFixed(3)
const dims=o=>fmt(o.w)+' &times; '+fmt(o.h)+' '+unit
function board(){
 if(onHome())return
 const sc=$('#scroll'),sm=mobile(),gap=sm?23:52
 let [a,b,d]=cards
 let scale=Math.min((sc.clientWidth-(sm?45:110))/a.w,(sc.clientWidth-(sm?45:110)-gap)/(b.w+d.w),(sc.clientHeight-(sm?135:234))/(a.h+Math.max(b.h,d.h)),sm?4:6.2)
 scale=Math.max(scale,Math.min((sm?188:416)/a.w,(sm?285:480)/(b.w+d.w)))*zoom
 const piece=(o,i)=>`<div class="piece ${i===active?'selected':''}" role="button" aria-label="Edit ${names[i]}" tabindex="0" data-index="${i}" style="--width:${o.w*scale}px"><div class="caption">${names[i]}<span>${dims(o)}</span></div><div class="art">${art(o,i)}${rep(4,n=>'<i class="handle" style="'+(n%2?'left':'right')+':-10px;'+(n<2?'top':'bottom')+':-10px"></i>')}</div></div>`
 $('#board').innerHTML=piece(a,0)+'<div id="pair">'+piece(b,1)+piece(d,2)+'</div>'
 highlightExtra()
 highlightLayer()
 $('#percent').textContent=Math.round(zoom*100)+'%'
 $('#in').disabled=zoom>=2.5;$('#out').disabled=zoom<=.5
 $('#undo').disabled=!past.length;$('#redo').disabled=!future.length
 save()
}
const options=(arr,v)=>arr.map(o=>`<option ${v===o?'selected':''}>${o}</option>`).join('')
const grid=(n,html)=>`<div class="grid" style="--n:${n}">${html}</div>`
const section=(title,body,after='')=>`<section><div class="between"><h3>${title}</h3>${after}</div>${body}</section>`
const detail=(name,html,open=false)=>`<details ${open?'open':''}><summary>${name}${icons['chevron-down']}</summary><div>${html}</div></details>`
const field=(name,body,right='')=>`<label class="field"><span class="between">${name}${right}</span>${body}</label>`
const counter=(k,t)=>`<small id="count-${k}">${t}</small>`
const txt=(k,t,n)=>{
 const value=c().removed?.includes(k)?'':c()[k]
 return field(t,`<input data-k="${k}" value="${esc(value)}" maxlength="${n}">`,counter(k,value.length+'/'+n))
}
const slider=(k,t,min,max)=>field(t,`<input type="range" data-k="${k}" value="${c()[k]}" min="${min}" max="${max}">`,counter(k,c()[k]+'%'))
const select=(k,t,items)=>field(t,`<select data-k="${k}">${options(items,c()[k])}</select>`)
const check=(k,t,checked=c()[k])=>`<label class="switch"><input type="checkbox" data-k="${k}" ${checked?'checked':''}>${t}</label>`
const picker=(k,t,value=c()[k])=>`<label class="picker"><span class="chip" style="background:${value}"></span>${t}<input data-k="${k}" type="color" value="${value}"></label>`
const choice=(key,v,t,body,cls='choice')=>`<button class="${cls} ${c()[key]===v?'on':''}" data-set="${key}" data-value="${v}" aria-pressed="${c()[key]===v}" title="${t}" aria-label="${t}">${body}</button>`
const styleSets=[
 {accent:'#dd5172',ink:'#812140',paper:'#ffe2d9',knit:'#ee7892',pattern:'Gingham',theme:1,details:["Heart","Rose"]},
 {accent:'#9471cc',ink:'#442577',paper:'#eee3ff',knit:'#9571e4',pattern:'Stars',theme:0,details:["Moon","Star"]},
 {accent:'#238a76',ink:'#174e4e',paper:'#d8f6df',knit:'#ec8f68',pattern:'Daisies',theme:0,details:["Daisy","Leaves"]},
 {accent:'#ec743b',ink:'#843826',paper:'#fff1bc',knit:'#ec9160',pattern:'Stripes',theme:0,details:["Tulip","Sun"]},
 {accent:'#548ad9',ink:'#1d3d79',paper:'#dcedff',knit:'#7eb6e5',pattern:'Gingham',theme:1,details:["Love","Star"]},
 {accent:'#da568d',ink:'#6f2453',paper:'#ffdef1',knit:'#bd81de',pattern:'Hearts',theme:1,details:["Heart","Puff"]},
 {accent:'#4eacbd',ink:'#21536a',paper:'#cff9f9',knit:'#729ae3',pattern:'Dots',theme:0,details:["Flower","Smiley"]},
 {accent:'#c67940',ink:'#632e28',paper:'#ffe9cd',knit:'#de7a63',pattern:'Hearts',theme:1,details:["Rose","Love"]},
 {accent:'#8564bf',ink:'#483073',paper:'#ffebf1',knit:'#d66a97',pattern:'Stripes',theme:1,details:["Heart","Moon"]},
 {accent:'#db5770',ink:'#8a3043',paper:'#fff5c8',knit:'#6bbd91',pattern:'Daisies',theme:0,details:["Daisy","Sun"]},
 {accent:'#5166c5',ink:'#273478',paper:'#e4e6ff',knit:'#9987d6',pattern:'Stars',theme:0,details:["Star","Puff"]},
 {accent:'#ca5090',ink:'#77304e',paper:'#e4f8ee',knit:'#cb72a8',pattern:'Dots',theme:1,details:["Flower","Heart"]}
]
const pick=items=>items[Math.floor(Math.random()*items.length)]
let recentStyles=[],roll=0
function randomStyle(){
 const targets=cards.filter((card,i)=>(linked||i===active)&&!groupFixed(card,i,'all'))
 if(!targets.length){toast('All layers are locked. Unlock a layer to try Random.');return}
 const candidates=styleSets.filter(s=>s.accent!==c().accent&&s.pattern!==c().pattern&&!recentStyles.includes(s))
 const palette=pick(candidates)
 recentStyles=[palette,...recentStyles.slice(0,4)]
 // Pick once per roll. Only the layout and maker pose are specific to a piece.
 const style={...palette,
  heading:pick(fontList.filter(f=>f!==c().font)),
  border:Math.random()<.8,
  shape:linked?pick(['Rounded','Square']):null,
  matched:linked
 }
 record()
 targets.forEach(card=>shuffleCard(card,cards.indexOf(card),style))
 randomButton.querySelector('svg').style.transform='rotate('+(++roll*180)+'deg)'
 render()
}
function poseGallery(o){
 return '<div class="pose-gallery">'+makerPoses.map(({name},i)=>{
  const image=svg(girl({...o,pose:i},'pose-'+i),'-112 -108 224 204')
  return choice('pose',i,name,image+'<span>'+name+'</span>')
 }).join('')+'</div>'
}
function themeChoices(o){
 const initials=()=>grid(3,['S','M','T'].map(x=>choice('initial',x,x,x,'shape')).join(''))+txt('initial','Custom initial',1)
 if(o.theme===2)return initials()
 const {key,label,draw,first}=themeCatalog[o.theme]
 const selected=o[key]??first
 const choices=Object.entries(draw).map(([name,paint])=>{
  const on=selected===name
  return `<button class="choice motif-option ${on?'on':''}" data-set="${key}" data-value="${name}" aria-pressed="${on}" title="${name}">${svg(paint(o.accent,o))}<span>${name}</span></button>`
 }).join('')
 return '<div class="motif-choices" role="group" aria-label="'+label+'"><div class="between"><strong>'+label+'</strong>'+
  (!o.icon?check('icon','Show art'):'')+'</div>'+grid(3,choices)+(key==='bowStyle'&&selected==='Initial'?'<div class="monogram-controls">'+initials()+'</div>':'')+'</div>'
}
function syncMotifOptions(card,source){
 for(const {key} of motifOptions){
  if(source[key]===undefined)delete card[key]
  else card[key]=source[key]
 }
}
function controls(reset=false){
 $('#jump-poses').hidden=active!==1
 randomButton.title=linked?'Random style for all three pieces with matching fonts and decorations':'Random style for this card'
 const f=$('#form'),scroll=f.scrollTop,opened=[...f.querySelectorAll('details')].map(d=>d.open),o=c()
 $('nav').innerHTML=labels.map((l,i)=>`<button data-index="${i}" class="${i===active?'on':''}">${icons[['panel-top','rectangle-vertical','heart'][i]]}${l}</button>`).join('')
 const dimensions=section('Dimensions',grid(2,['w','h'].map((k,i)=>field(i?'Height':'Width',`<input type="number" step="any" min="${fmt(15)}" max="${fmt(400)}" data-k="${k}" value="${fmt(o[k])}">`)).join('')),`<select aria-label="Units" class="units" data-k="unit">${options(Object.keys(units),unit)}</select>`)
 const themes=section('Theme',grid(4,themeNames.map((t,i)=>{
  const accent=['#f891ae','#ed5676','#a27ad8','#ef7195','#e37380','#77acdd','#ee86ac','#6b91d6'][i]
  const art=svg(motif({accent,theme:i,initial:o.initial||'S'}))
  return choice('theme',i,t,art+'<span>'+t+'</span>','choice theme-option')
 }).join(''))+themeChoices(o),check('linked','Match set',linked))
 const logoTint=active===0?'<div class="between logo-tint">'+picker('logoColor','Logo colour',o.logoColor||layerTint(o,'ball',o.accent))+'<button type="button" id="match-logo" '+(o.logoColor||o.layerTints?.ball?'':'disabled')+'>Match accent</button></div>':''
 const colors=section('Colours','<div class="colors">'+palettes.map(([a,p,k,t],i)=>`<button class="swatch ${o.accent===a?'on':''}" style="background:${a}" data-set="palette" data-value="${i}" title="${t}" aria-label="${t}">${o.accent===a?icons.check:''}</button>`).join('')+ '<label class="picker" title="Custom accent"><span class="swatch" style="display:grid;place-items:center;background:conic-gradient(#ff617a,#ffdf67,#7ddfac,#86c9ff,#c287ff,#ff617a)">+</span><input type="color" aria-label="Custom accent" data-k="accent" value="'+o.accent+'"></label></div><div class="between">'+picker('paper','Paper')+picker('ink','Text')+picker('accent','Accent')+'</div>'+logoTint)
 const shape=section('Card shape',grid(5,shapeList.map(s=>choice('shape',s,s,svg(path(outline(s,s==='Heart'||s==='Scallop'?78:100,s==='Heart'||s==='Scallop'?78:68),'none',s===o.shape?'#ca3e6d':'#746773',5),' -60 -48 120 96'),'shape')).join('')),lockButton('shape','card shape'))
 const message=active===0?'':messagePanel()
 const text=detail(['Text & font','Font & position','Font & size'][active],(active===0?txt('title','Brand name',24)+txt('sub','Quote',55):'')+select('font','Typeface',fontList)+slider('size','Text size',55,140)+(active===1?slider('area','Text width',20,90)+slider('tx','Horizontal position',-38,38)+slider('ty','Vertical position',-41,41):''),true)
 const character=active===1?detail('Curly-haired maker',poseGallery(o)+grid(3,['High bun','Puffs','Loose curls'].map((t,i)=>choice('look',i,t,t,'shape')).join(''))+'<div class="between" style="margin-top:14px">'+picker('hair','Hair')+picker('skin','Skin')+picker('knit','Knit')+check('person','Show')+'</div>'+slider('x','Move left / right',-35,35)+slider('y','Move up / down',-35,35),true):''
 const elements=detail('Elements','<div class="checks">'+check('ball','Yarn')+check('icon','Theme art')+check('border','Stitching')+check('deco','Details')+check('holes','Punch holes')+'</div>'+select('pattern','Paper pattern',paperPatterns)+extrasPanel()+slider('scale','Artwork size',45,145),true)
 f.innerHTML=dimensions+message+themes+colors+shape+text+character+elements+'<button style="margin-top:18px;width:100%" id="restore">'+icons['rotate-ccw']+'Reset this piece</button>'
 extraInspector()
 if(!reset)f.querySelectorAll('details').forEach((d,i)=>d.open=opened[i]??true)
 f.scrollTop=reset?0:scroll
 showInspector(reset)
}
function render(reset=false){controls(reset);board()}
function edit(k,v,live=false){
 if(k==='unit'){unit=v;render();return}
 if(k==='linked'){record();linked=v;if(linked){for(const o of cards){manualStyle(o,cards.indexOf(o),k);syncMotifOptions(o,c());Object.assign(o,{initial:c().initial,theme:c().theme,accent:c().accent});}}render();return}
 record(live?k+active:'')
 if(k==='pose')c().person=true
 const variant=isMotifOption(k)
 const targets=linked&&(variant||['theme','palette','initial','accent'].includes(k))?cards:[c()]
 for(const o of targets){
 manualStyle(o,cards.indexOf(o),k)
 if(k==='theme'&&linked){syncMotifOptions(o,c());o.initial=c().initial}
 if(variant)o.theme=c().theme
 if(k==='palette'){
 const [a,p,ink]=palettes[v];Object.assign(o,{accent:a,paper:cards.indexOf(o)===0?p:tint(p,cards.indexOf(o)===1?.72:.39),ink})
 }else{
 if(k==='shape'&&o===cards[1]&&['Heart','Oval','Scallop'].includes(v))o.ty=v==='Heart'?21:28
 else if(k==='shape'&&o===cards[1])o.ty=36
 if(o.removed?.includes(k))o.removed=o.removed.filter(key=>key!==k)
 if((k==='deco'||k==='icon')&&v&&o.removed)o.removed=o.removed.filter(key=>!key.startsWith(k==='icon'?'theme':'detail'))
 o[k]=v
 }
 }
 if(!live)controls()
 board()
}
$('#form').addEventListener('input',e=>{
 const el=e.target,k=el.dataset.k
 if(el.id==='choose-extra')return chooseExtra(+el.value)
 if(el.dataset.extraField)return changeExtra(el,el.dataset.extraField)
 if(!k||el.type==='number')return
 let v=el.value
 if(k==='initial')v=el.value=v.replace(/[^a-z]/gi,'').toUpperCase()
 if(el.type==='color'){
 if(k==='logoColor')$('#match-logo').disabled=false
 $('#form').querySelectorAll('[data-k="'+k+'"]').forEach(input=>{input.value=v;input.previousElementSibling.style.background=v})
 }
 if(el.type==='range')v=+v
 const count=$('#count-'+k)
 if(count)count.textContent=el.type==='range'?v+'%':v.length+'/'+el.maxLength
 edit(k,el.type==='checkbox'?el.checked:v,el.type!=='checkbox'&&el.tagName!=='SELECT')
})
$('#form').addEventListener('change',e=>{
 const el=e.target,k=el.dataset.k
 if(el.type==='number'){
 const n=+(+el.value*units[unit]).toFixed(2)
 if(n<15||n>400){toast('Choose a size between 15 and 400 mm.');el.value=fmt(c()[k]);return}
 edit(k,n,true)
 }
 if(k&&(el.type==='color'||k==='initial'))controls()
})
function selectCard(i){
 active=i;selectedExtra=-1;inspector=null;last='';render(true)
 if(zoom>1) $('.selected').scrollIntoView({block:'nearest',inline:'nearest'})
}
function download(o,i){
 const blob=new Blob([art(o,i,'card',true)],{type:'image/svg+xml;charset=utf-8'})
 downloadFile(blob,'Loopberry-'+labels[i].replace(' ','-')+'.svg')
}
const modal=$('#modal')
function downloadMenu(){
 modal.innerHTML='<div class="between"><h2>Export</h2>'+btn('close','x','Close')+'</div>'+
 '<button id="export-design" class="upload">'+icons['file-down']+'Export design <small>.loopberry.json</small></button><h3>Download SVG</h3>'+cards.map((o,i)=>`<button style="width:100%;justify-content:space-between;margin-top:12px;gap:25px" data-file="${i}">${names[i]} <small>${dims(o)}</small>${icons.download}</button>`).join('')
 modal.showModal()
}

function sheetMenu(){
 const number=(k,min,max,value)=>'<input required type="number" data-p="'+k+'" min="'+min+'" max="'+max+'" value="'+value+'">'
 const option=(k,t)=>'<label class="switch"><input type="checkbox" id="'+k+'" data-p="'+k+'" '+(jobs[k]?'checked':'')+'>'+t+'</label>'
 modal.innerHTML='<div class="between"><h2>Print sheet</h2>'+btn('close','x','Close')+'</div><div class="printlayout"><div id="settings">'+
 grid(2,field('Paper size','<select data-p="paper">'+options(paperList,jobs.paper)+'</select>')+
 field('Orientation','<select data-p="orientation">'+options(orientationList,jobs.orientation)+'</select>'))+
 grid(2,field('Margin (mm)',number('margin',0,40,jobs.margin))+field('Gap (mm)',number('gap',2,40,jobs.gap)))+
 '<h3>Copies</h3>'+grid(3,labels.map((t,i)=>field(t,number(i,0,50,jobs.qty[i]))).join(''))+
 '<div class="print-options">'+option('marks','Crop marks')+'</div>'+
 '<button id="auto-arrange" aria-pressed="'+jobs.arrange+'" aria-describedby="arrange-tip">'+icons['layout-grid']+'Auto arrange'+icons.check+'</button>'+
 '<div id="turn-option">'+option('turns','Allow 90° turns')+'</div>'+
 '<p class="subtle" id="arrange-tip">Fit more on each sheet without resizing or splitting pieces.</p>'+
 '<div id="status" role="status"></div><button class="primary" id="go">'+icons.printer+'Print / Save PDF</button>'+
 '<p class="subtle print-tip">Print at 100% with margins set to none.</p></div><div id="preview" aria-label="Print preview"></div></div>'
 modal.showModal();layout()
}
modal.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.p
 if(k===undefined)return
 if(el.validity.valid){
  if(/^\d$/.test(k))jobs.qty[k]=+el.value
  else jobs[k]=el.type==='checkbox'?el.checked:el.type==='number'?+el.value:el.value
  save()
 }
 layout()
})
function layout(){
 let [W,H]={'A4':[210,297],'A3':[297,420],'A5':[148,210],'US Letter':[215.9,279.4]}[jobs.paper]
 if(jobs.orientation==='Landscape')[W,H]=[H,W]
 $('#auto-arrange').setAttribute('aria-pressed',jobs.arrange)
 $('#turn-option').hidden=!jobs.arrange
 const invalid=$('#settings input:invalid')
 const {pages,count,saved,turned,tooLarge,canTurn}=invalid?{}:planSheets(cards,jobs,W,H)
 let error=''
 if(invalid)error='Enter a whole number from '+invalid.min+' to '+invalid.max+'.'
 else if(!count)error='Add at least one copy.'
 else if(tooLarge!==undefined)error=names[tooLarge]+' does not fit. '+(canTurn?(jobs.arrange?'Allow 90° turns.':'Try Auto arrange with 90° turns.'):'Choose larger paper or reduce the margin.')
 const status=$('#status')
 status.classList.toggle('warning',!!error)
 $('#go').disabled=!!error
 if(error){
  status.textContent=error
  $('#preview').innerHTML='<span class="subtle">No preview available</span>'
  $('#print').replaceChildren()
  return
 }
 const g=jobs.gap
 function crop(w,h){
  if(!jobs.marks)return ''
  const dx=w*10,dy=h*10,l=Math.min(g*5,18)
  return `<svg style="position:absolute;inset:0;overflow:visible" viewBox="0 0 ${dx} ${dy}">${rep(4,j=>group(j%2?dx:0,j<2?0:dy,1,line('M0 '+(j<2?-2:2)+' V'+(j<2?-l:l)+' M'+(j%2?2:-2)+' 0 H'+(j%2?l:-l),'#888',1)))}</svg>`
 }
 const html=real=>pages.map(list=>`<div class="sheet" style="${real?'width:'+W+'mm;height:'+H+'mm':'width:100%;aspect-ratio:'+W+'/'+H}">`+list.map(({x,y,i,n,turned})=>{
  const o=cards[i],[w,h]=turned?[o.h,o.w]:[o.w,o.h]
  return `<div class="copy ${jobs.marks?'trim':''}" data-card="${i}" style="left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${h/H*100}%">${art(o,i,(real?'p':'v')+n,false,turned)}${crop(w,h)}</div>`
 }).join('')+'</div>').join('')
 const sheets=n=>n+' sheet'+(n===1?'':'s')
 status.innerHTML='<strong>'+sheets(pages.length)+' · '+count+' piece'+(count===1?'':'s')+'</strong>'+
 (saved?'<span class="saving">'+sheets(saved)+' saved</span>':'')+
 (turned?'<small>'+turned+' turned 90°</small>':'')
 $('#preview').innerHTML=html(false)
 $('#preview').scrollTop=0
 $('#print').innerHTML=html(true)
 $('#paper').textContent='@page{size:'+W+'mm '+H+'mm;margin:0}'
}
function magnify(z){
 zoom=Math.min(2.5,Math.max(.5,z));board()
 const sc=$('#scroll')
 sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2
 if(zoom<=1)sc.scrollTop=0
 else $('.selected').scrollIntoView({block:'nearest',inline:'nearest'})
}
let drag=null
const canvas=$('#board')
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 const text=e.target.closest('[data-box]')
 if(text){
  const index=+text.dataset.box,piece=+text.closest('.piece').dataset.index
  const box=text.closest('svg').getBoundingClientRect()
  if(piece!==active)selectCard(piece)
  inspect(index)
  const item=c().boxes[index]
  drag={item,text:true,box,left:item.x,top:item.y,x:e.clientX,y:e.clientY,started:false}
  canvas.setPointerCapture(e.pointerId)
  return
 }
 if(inspector!==null)inspect(null)
 const sticker=e.target.closest('[data-extra]')
 if(sticker){
  const index=+sticker.dataset.extra,piece=+sticker.closest('.piece').dataset.index
  const box=sticker.closest('svg').getBoundingClientRect()
  if(piece!==active)selectCard(piece)
  chooseExtra(index)
  const item=c().extras[index]
  drag={item,box,left:item.x,top:item.y,x:e.clientX,y:e.clientY,started:false}
  canvas.setPointerCapture(e.pointerId)
  return
 }
 if(selectedExtra!==-1)chooseExtra(-1,false)
 const target=e.target.closest('[data-move]')
 if(!target)return
 const box=target.closest('svg').getBoundingClientRect(),key=target.dataset.move
 const piece=+target.closest('.piece').dataset.index
 if(piece!==active)selectCard(piece)
 const [px,py]=c().moves?.[key]||[0,0]
 const [left,top]=key==='girl'?[c().x,c().y]:key==='title'&&active===1?[c().tx,c().ty]:[px,py]
 drag={key,part:target.dataset.part,box,left,top,x:e.clientX,y:e.clientY,started:false}
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag)return
 let {key,box,left,top,x,y}=drag
 if(!drag.started){
 if(Math.hypot(e.clientX-x,e.clientY-y)<3)return
 record();drag.started=true
 }
 const clamp=(value,limit)=>Math.min(limit,Math.max(-limit,Math.round(value)))
 const dx=left+100*(e.clientX-x)/box.width,dy=top+100*(e.clientY-y)/box.height
 if(drag.item){drag.item.x=clamp(dx,48);drag.item.y=clamp(dy,48)}
 else if(key==='girl'){c().x=clamp(dx,35);c().y=clamp(dy,35)}
 else if(key==='title'&&active===1){c().tx=clamp(dx,38);c().ty=clamp(dy,41)}
 else{c().moves??={};c().moves[key]=[clamp(dx,90),clamp(dy,90)]}
 board()
}
canvas.onlostpointercapture=()=>{
 if(drag?.started){if(drag.text)showInspector(false);else if(drag.item)extraInspector();else controls()}
 else if(drag?.part)inspect(drag.part)
 drag=null
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-index]')
 if(!b)return
 const {index,set,value,file}=b.dataset
 if(index!==undefined)return +index===active?null:selectCard(+index)
 if(file!==undefined){download(cards[file],+file);modal.close();return}
 if(b.dataset.fix)return toggleLock(b.dataset.fix,b.closest('#inspector,#form'))
 if(b.dataset.stamp)return addExtra(b.dataset.stamp)
 if(set)return edit(set,['pose','look','theme'].includes(set)?+value:value)
 switch(b.id){
 case 'match-logo':
  record()
  delete c().logoColor
  if(c().layerTints)delete c().layerTints.ball
  render()
  break
 case 'random-style':randomStyle();break
 case 'add-box':addBox();break
 case 'layers':inspect(typeof inspector==='string'?null:'layers');break
 case 'jump-poses':{
  inspect(null)
  const gallery=$('.pose-gallery')
  gallery.closest('details').open=true
  gallery.scrollIntoView({block:'start'})
  break
 }
 case 'jump-extras':inspect(null);showExtras();break
 case 'copy-extra':addExtra(c().extras[selectedExtra].type,c().extras[selectedExtra]);break
 case 'delete-extra':deleteExtra();break
 case 'undo':historyMove(past,future);break
 case 'redo':historyMove(future,past);break
 case 'restore':case 'reset':record();inspector=null;cards[active]=structuredClone(defaults[active]);render(true);break
 case 'in':magnify(zoom+.1);break
 case 'out':magnify(zoom-.1);break
 case 'percent':case 'fit':magnify(1);break
 case 'save-design':saveDesign();break
 case 'open-design':openDesignMenu();break
 case 'export-design':exportDesign(makeBackup());modal.close();break
 case 'download':downloadMenu();break
 case 'sheet':sheetMenu();break
 case 'auto-arrange':jobs.arrange=!jobs.arrange;save();layout();break
 case 'close':modal.close();break
 case 'go':modal.close();requestAnimationFrame(()=>window.print());break
 }
})
document.addEventListener('keydown',e=>{
 if(onHome()){
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='p'){e.preventDefault();if(!modal.open)sheetMenu()}
  return
 }
 if(e.target.matches('.piece')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='s'){
  e.preventDefault()
  if(!modal.open&&!e.repeat){document.activeElement.blur();saveDesign()}
  return
 }
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='p'){e.preventDefault();if(!modal.open)sheetMenu();return}
 if(e.target.matches('input,select,textarea')||modal.open)return
 if(inspector!==null&&e.key==='Escape'){inspect(null);return}
 if(inspector!==null&&inspector!=='layers'&&['Backspace','Delete'].includes(e.key)){
  e.preventDefault()
  if(typeof inspector==='number')removeBox(inspector)
  else if(visiblePreset(inspector))changePreset(inspector)
  return
 }
 if(selectedExtra!==-1&&['Backspace','Delete'].includes(e.key)){e.preventDefault();deleteExtra();return}
 if(selectedExtra!==-1&&e.key==='Escape'){chooseExtra(-1,false);return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'#redo':'#undo').click()}
})
window.addEventListener('resize',board)
bindTextTools()
bindMessages()
recoverDraft()
initHome()
Promise.all(['Pacifico','Fredoka','Lobster','Caveat','Nunito'].map(f=>document.fonts.load('20px '+f))).then(()=>{
 if(onHome())paintHome()
 else board()
})
