function daisy(color){
 const petals=rep(10,i=>group(0,0,1,
  path('M-5 -10 C-12 -19 -14 -49 0 -49 C14 -49 12 -19 5 -10Z',color,tint(color,-.27),2.6)+
  line('M0 -16 V-29',tint(color,-.14),2.8),36*i))
 return petals+circle(0,0,18,'#f5a82a')+circle(0,-2,15,'#ffce49')+circle(-5,-7,4,'#fff0a0')
}
function tulip(color){
 const edge=tint(color,-.24)
 return line('M0 0 Q-3 22 1 47','#568957',6)+
  path('M0 45 Q-34 46 -38 8 Q-8 14 0 45 M1 41 Q1 14 36 4 Q32 34 1 41','#80b976','#548954',2)+
  line('M-22 24 L-4 42 M6 36 L23 18','#578e55',3)+
  path('M-21 -16 Q-17 -37 0 -50 Q21 -34 21 -13 L0 4Z',tint(color,.33),edge,2.8)+
  path('M-32 -41 Q0 -33 17 5 Q-33 18 -32 -41Z',color,edge,3)+
  path('M-16 4 Q-4 -33 32 -41 Q35 20 -16 4Z',tint(color,.13),edge,3)+
  line('M2 -4 L17 -21',tint(color,.52),4)
}
function puff(color){
 const petal=path('M-3 -6 C-26 -13 -26 -48 0 -48 C26 -48 26 -13 3 -6Z',color,tint(color,-.26),2.5)+
  line('M-4 -13 C-22 -34 -5 -52 3 -37 Q10 -26 1 -12 M9 -16 Q21 -30 9 -40',tint(color,-.16),3.5)+
  line('M-10 -24 Q-13 -37 -3 -42 M-4 -18 Q0 -28 -4 -35 M6 -19 Q13 -31 6 -39',tint(color,.55),3)
 return rep(6,i=>group(0,0,1,petal,i*60))+circle(0,0,15,'#f5b749')+
  rep(7,i=>group(0,0,1,circle(0,-9,5,'#fff1aa'),i*360/7))+circle(0,0,5,'#ffce58')
}
function rose(color){
 const edge=tint(color,-.32)
 const ring=(n,r,fill,angle)=>rep(n,i=>group(0,0,r,
  path('M-29 -15 C-34 -34 -19 -45 0 -43 C22 -49 33 -32 28 -10 Q0 -25 -29 -15Z',fill,edge,2.8)+
  line('M-21 -29 Q-15 -38 -3 -37',tint(fill,.46),3),i*360/n+angle))
 return path('M0 30 Q-3 48 -48 43 Q-45 6 0 30 M0 33 Q17 50 48 37 Q42 3 0 33','#81b775','#528652',2.5)+
  group(0,-5,.92,circle(0,0,39,edge)+ring(5,1,color,9)+ring(4,.72,tint(color,.14),38)+
  circle(0,0,18,tint(color,.26))+line('M-12 13 C-30 -14 10 -29 16 -6 C22 13 -8 18 -9 3 Q-9 -9 3 -4',edge,4))
}
function plush(color,bunny){
 const ink='#543339',edge=tint(color,-.38),y=bunny?15:7
 const pair=part=>part+'<g transform="scale(-1 1)">'+part+'</g>'
 const ear=bunny?
  path('M9 -11 C3 -62 47 -64 27 -5Z',color,edge,3.4)+line('M18 -17 Q19 -30 25 -38','#f3a1ac',6):
  circle(30,-23,18,color,'stroke="'+edge+'" stroke-width="3"')+circle(30,-23,10,tint(color,.54))
 const eyes=pair(circle(17,0,5.3,ink)+circle(15.7,-1.9,1.5,'white')+circle(27,10,5.3,'#f69a9d'))
 return pair(ear)+group(0,y,bunny?.94:1,
  path('M-42 5 C-42 -16 -25 -35 0 -35 C25 -35 42 -16 42 5 C42 26 24 34 0 34 C-24 34 -42 26 -42 5Z',color,edge,3.2)+
  line('M-11 -23 l4 4 4 -4 M2 -23 l4 4 4 -4',tint(color,-.17),2.6)+eyes+
  (bunny?'':circle(0,13,15,tint(color,.67)))+
  path('M-6 7 C-6 3 6 3 6 7 Q0 16 -6 7Z',bunny?'#d36381':ink,ink,1.4)+
  line('M0 11 V14 Q-4 20 -10 15 M0 14 Q4 20 10 15',ink,2.8))+
  (bunny?group(28,-6,.25,flower('#f5749e',false,5)):group(0,42,.2,heart('#e45376')))
}
const stickers={
 Star:{color:'#ffc139',draw:color=>path('M-4 -44 Q0 -54 5 -44 L17 -18 L44 -14 Q55 -12 47 -4 L26 15 L31 42 Q32 52 22 47 L0 34 L-24 47 Q-33 51 -31 42 L-26 15 L-47 -5 Q-54 -12 -43 -14 L-16 -18Z',color,tint(color,-.14),3)+line('M-4 -28 L-12 -10 L-29 -7',tint(color,.62),5)},
 Moon:{color:'#aa91ea',draw:color=>path('M15 -45 C-12 -30 -9 26 44 17 C25 68 -54 45 -44 -9 Q-36 -51 15 -45Z',color,tint(color,-.15),3)+group(24,-20,.75,shine)},
 Sun:{color:'#ffad31',draw:color=>rep(12,i=>group(0,0,1,line('M0 -37 L0 -48',color,7),30*i))+circle(0,0,29,color)+path('M-19 -7 Q-16 -20 0 -21', 'none',tint(color,.6),5)},
 Flower:{color:'#ef8eba',draw:color=>group(0,0,.97,flower(color,true,5))},
 Leaves:{color:'#75ad73',draw:color=>line('M-33 46 Q-6 10 30 -24',tint(color,-.3),6)+path('M-17 24 Q-61 -2 -32 -43 Q3 -26 -17 24',color)+path('M-17 24 Q19 -12 49 10 Q29 44 -17 24',tint(color,.2))+path('M10 -7 Q5 -38 43 -47 Q53 -9 10 -7',color)+line('M-16 22 L-26 -16 M-13 22 L25 16 M7 -5 L30 -30',tint(color,-.27),3)},
 Smiley:{color:'#ffd05d',draw:color=>circle(0,0,46,color,'stroke="'+tint(color,-.15)+'" stroke-width="3"')+line('M-15 -14 V-6 M15 -14 V-6 M-21 9 C-15 32 16 32 21 9','#502937',6)+circle(-29,5,6,'#ff907a')+circle(29,5,6,'#ff907a')},
 Love:{color:'#eb547b',draw:color=>group(-10,7,.77,heart(color),-16)+group(24,-21,.52,heart(tint(color,.36)),18)},
 Heart:{color:'#f36c91',draw:color=>heart(color)+line('M-34 -12 Q-33 -26 -19 -27',tint(color,.58),6)},
 Daisy:{color:'#fffaf0',draw:daisy},
 Tulip:{color:'#fb7492',draw:tulip},
 Puff:{color:'#bc87e0',draw:puff,label:'Puff / popcorn blossom'},
 Rose:{color:'#e54a70',draw:rose},
 Teddy:{color:'#dba06d',draw:color=>plush(color,false),size:16},
 Bunny:{color:'#fff1e9',draw:color=>plush(color,true),size:16}
}
const maxExtras=64
const extraLimits={size:[4,42],angle:[-180,180],x:[-48,48],y:[-48,48]}
const imageLimits={...extraLimits,size:[3,200],opacity:[1,100]}
const limitsFor=item=>isImage(item)?imageLimits:extraLimits
let selectedExtra=-1
function readExtras(list){
 expectValue(Array.isArray(list)&&list.length<=maxExtras)
 return list.map(item=>{
  expectValue(object(item)&&typeof item.type==='string')
  const clean={type:item.type}
  if(isImage(item)){
   expectValue(whole(item.assetId,1,1000000))
   clean.assetId=item.assetId
  }else{
   expectValue(Object.hasOwn(stickers,item.type))
   expectValue(typeof item.color==='string'&&/^#[a-f0-9]{6}$/i.test(item.color))
   clean.color=item.color
  }
  for(const [key,limits] of Object.entries(limitsFor(item))){
   expectValue(whole(item[key],...limits))
   clean[key]=item[key]
  }
  readItemLock(item,clean)
  return clean
 })
}
function drawExtras(card,w,h,interactive,assets){
 return (card.extras||[]).map((item,index)=>{
  const size=Math.min(w,h)*item.size/100
  const body=group(0,0,size/100,drawing(item,assets),item.angle)
  const ratio=isImage(item)?assetFor(item,assets).ratio:1
  const dx=size*(.5*Math.min(1,ratio)+.08),dy=size*(.5*Math.min(1,1/ratio)+.08)
  const handle=interactive?`<rect x="${-dx}" y="${-dy}" width="${dx*2}" height="${dy*2}" rx="${Math.min(dx,dy)*.2}" transform="rotate(${item.angle})" fill="transparent" vector-effect="non-scaling-stroke"/>`:''
  return `<g data-extra="${index}" transform="translate(${w*item.x/100} ${h*item.y/100})">${handle}${body}</g>`
 }).join('')
}
function extrasPanel(){
 const palette=Object.entries(stickers).map(([name,style])=>
  `<button class="choice stamp" data-stamp="${name}" title="Add ${style.label||name}" aria-label="Add ${style.label||name}">${svg(style.draw(style.color))}${name}</button>`).join('')
 return '<div id="extras"><div class="between"><h3>Extra decorations</h3><small id="extra-count"></small></div>'+
  grid(4,palette)+'<div id="extra-editor"></div></div>'
}
function highlightExtra(){
 document.querySelectorAll('#board .current-extra').forEach(node=>node.classList.remove('current-extra'))
 $('.selected [data-extra="'+selectedExtra+'"]')?.classList.add('current-extra')
}
function extraInspector(){
 const list=c().extras||[],panel=$('#extra-editor')
 $('#extra-count').textContent=list.length?list.length+' / '+maxExtras:''
 if(!list.length){selectedExtra=-1;panel.replaceChildren();return}
 const item=list[selectedExtra]
 const opts=list.map((o,i)=>`<option value="${i}" ${i===selectedExtra?'selected':''}>${i+1}. ${esc(assetName(o))}</option>`).join('')
 const bar='<div class="row extra-row"><select aria-label="Choose decoration" id="choose-extra"><option value="-1">Select decoration</option>'+opts+'</select>'
 if(!item){panel.innerHTML=bar+'</div>';return}
 const range=(key,name,suffix='%')=>field(name,`<input type="range" data-extra-field="${key}" min="${limitsFor(item)[key][0]}" max="${limitsFor(item)[key][1]}" value="${item[key]}">`,counter('extra-'+key,item[key]+suffix))
 panel.innerHTML=bar+
  (isImage(item)?btn('replace-image','refresh-cw','Replace image'):`<label class="picker" title="Decoration colour"><span class="chip" style="background:${item.color}"></span><input aria-label="Decoration colour" type="color" data-extra-field="color" value="${item.color}"></label>`)+
  lockButton('extra-'+selectedExtra,item.type)+btn('copy-extra','copy-plus','Duplicate decoration')+btn('delete-extra','trash-2','Delete decoration')+'</div>'+
  grid(2,range('size','Size')+range('angle','Angle','&deg;'))+
  grid(2,range('x','Horizontal')+range('y','Vertical'))+
  (isImage(item)?range('opacity','Opacity')+'<small class="image-tip">Drag the image on your design to position it.</small>':'')
}
function showExtras(focusSelection=false){
 const panel=$('#extras'),scroller=$('#form')
 panel.closest('details').open=true
 const target=focusSelection&&panel.offsetHeight>scroller.clientHeight?$('#extra-editor'):panel
 const box=target.getBoundingClientRect(),bounds=scroller.getBoundingClientRect()
 if(box.top<bounds.top||box.bottom>bounds.bottom)scroller.scrollTop+=box.top-bounds.top-8
}
function chooseExtra(index,show=true){
 selectedExtra=index
 extraInspector()
 highlightExtra()
 if(show)showExtras(index>=0)
}
function findSpot(size){
 const picture=$('.selected [data-face="front"]')||$('.selected .art>svg')
 const box=picture.getBoundingClientRect()
 const radius=Math.min(box.width,box.height)*size/200
 const {w,h}=c()
 const shape=picture.querySelector('clipPath path')
 const obstacles=[...picture.querySelectorAll('[data-move],[data-extra],[data-box],g[clip-path]>circle')].map(node=>({
  rect:node.getBoundingClientRect(),text:!!node.querySelector('text')
 }))
 const locations=active===0?
  [[-40,-34],[40,34],[30,-34],[-31,34],[21,28],[-20,27],[40,-34],[-40,34]]:
  [[0,-32],[-23,-23],[24,20],[-29,21],[28,-19],[0,30],[-34,2],[34,2]]
 const existing=c().extras||[]
 for(let y=-36;y<=36;y+=6)for(let x=-42;x<=42;x+=3)locations.push([x,y])
 let best=[0,0],score=-Infinity
 for(const [x,y] of locations){
  const cx=box.x+box.width*(.5+x/100),cy=box.y+box.height*(.5+y/100)
  const space=radius+Math.min(box.width,box.height)*.05
  if(![[-1,-1],[1,-1],[-1,1],[1,1]].every(([dx,dy])=>shape.isPointInFill(new DOMPoint(w*10*(x/100+dx*space/box.width),h*10*(y/100+dy*space/box.height)))))continue
  let clearance=Infinity
  for(const {rect,text} of obstacles){
   const gap=Math.max(rect.left-cx,cx-rect.right,rect.top-cy,cy-rect.bottom)
   clearance=Math.min(clearance,text&&gap<radius*1.15?gap-radius*2:gap)
  }
  const separation=existing.reduce((gap,other)=>Math.min(gap,
   Math.hypot((other.x-x)*box.width/100,(other.y-y)*box.height/100)),radius*8)
  const rank=clearance+(clearance>=radius?Math.min(radius*8,separation)*.14:0)
  if(rank>score){score=rank;best=[x,y]}
  if(clearance>=radius*1.3&&separation>=radius*4)break
 }
 return best
}
function addExtra(type,source){
 if(c().extras?.length>=maxExtras){toast('This card has 64 extra decorations. Remove one to add another.');return}
 if(type==='Image'){
  const [x,y]=findSpot(source.size)
  record()
  c().extras.push({...source,x,y})
  selectedExtra=c().extras.length-1
  board();chooseExtra(selectedExtra);return
 }
 const size=source?.size??stickers[type].size??(active===0?15:11)
 const [x,y]=findSpot(size)
 record()
 const list=c().extras??=[]
 list.push({type,color:source?.color??stickers[type].color,size,angle:source?.angle??0,x,y})
 selectedExtra=list.length-1
 board()
 chooseExtra(selectedExtra,false)
 showExtras(true)
}
function deleteExtra(){
 const list=c().extras
 if(!list?.[selectedExtra])return
 record()
 list.splice(selectedExtra,1)
 if(!list.length)delete c().extras
 selectedExtra=Math.min(selectedExtra,list.length-1)
 board()
 chooseExtra(selectedExtra,false)
}
function changeExtra(el,key){
 const item=c().extras?.[selectedExtra]
 if(!item)return
 record('extra-'+active+'-'+selectedExtra+'-'+key)
 if(key==='color'){
  item.color=el.value
  el.previousElementSibling.style.background=el.value
 }else{
  item[key]=+el.value
  $('#count-extra-'+key).textContent=el.value+(key==='angle'?'\u00b0':'%')
 }
 board()
}
