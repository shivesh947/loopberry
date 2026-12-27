const originalSets=[
 // Name, theme, accent, ink, paper, sweater, pose, pattern, tag, type, initial, artwork
 ['Strawberry milk',0,'#ec6790','#942650','#ffdfeb','#ea7da3',4,'Gingham','Scallop','Pacifico'],
 ['Blueberry skies',1,'#5798da','#344986','#d9edff','#80b1ea',3,'Dots','Heart','Fredoka'],
 ['Honey daisy',0,'#ed9951','#904e24','#ffedac','#ef9a53',5,'Daisies','Oval','Lobster'],
 ['Lilac letters',2,'#a880d7','#5f3b86','#eaddff','#b49cdf',8,'Stars','Scallop','Pacifico','S'],
 ['Mint meadow',0,'#45ac8d','#205c4b','#cbf4e3','#80b5a0',0,'Dots','Rounded','Fredoka'],
 ['Peachy hugs',1,'#ee7b6d','#912e42','#ffdfcd','#ef8995',12,'Hearts','Scallop','Pacifico'],
 ['Ocean initials',2,'#509ba9','#21506f','#ccf2f7','#829ce6',13,'Stripes','Rounded','Lobster','M'],
 ['Cherry wish',1,'#d64f72','#932744','#ffcfd9','#d96589',18,'Gingham','Heart','Caveat'],
 ['Cherry café',3,'#ec5376','#80213d','#ffe0e6','#ee7a91',0,'Gingham','Scallop','Lobster','S','Cherries'],
 ['Capybara club',4,'#75ad81','#425633','#e0f0d2','#fab765',3,'Dots','Rounded','Fredoka','S','Capybara'],
 ['Jellyfish cove',5,'#6a98d7','#304480','#d7edff','#a389d8',4,'Stars','Oval','Pacifico','S','Jellyfish'],
 ['Ribbon blush',6,'#d96b95','#8e3657','#fce3ee','#db7898',2,'Stripes','Scallop','Lobster','S','Thick bow'],
 ['Nazar blue',7,'#4672c0','#233963','#d7edff','#607fba',6,'Dots','Oval','Fredoka','S','Nazar'],
 ['Diwali glow',7,'#d45e7d','#7c2846','#ffe7ab','#e48b5a',5,'Stars','Scallop','Lobster','S','Diwali'],
 ['Pumpkin patch',7,'#ea823e','#543059','#ffe7cd','#a780bd',7,'Stripes','Rounded','Fredoka','S','Halloween'],
 ['Christmas pine',7,'#419177','#94314a','#dbf1df','#da6076',1,'Stars','Scallop','Pacifico','S','Christmas']
].map(([name,theme,accent,ink,paper,knit,pose,pattern,shape,font,initial='S',motifName],i)=>({
 name,theme,accent,ink,paper,knit,pose,pattern,shape,font,initial,motifName,look:[0,0,2,0,0,1,2,0][i]??0
}))
// Each palette lists accent, text, paper and sweater. Message numbers refer
// to the editable suggestion lists shared with the studio.
function collection(theme,rows){
 return rows.map(([name,artwork,palette,pose,look,pattern,shape,font,thanks,details,credit=0,initial='S'])=>{
  const [accent,ink,paper,knit]=palette.split(' ').map(hex=>'#'+hex)
  const letter=theme===2
  return {name,theme,accent,ink,paper,knit,pose,look,pattern,shape,font,thanks,credit,
   details:details.split(' '),motifName:letter?undefined:artwork,initial:letter?artwork:initial}
 })
}
const homeTemplates=[
 ...originalSets,
 ...collection(0,[
  ['Sunflower picnic','Sunflower','e26170 84293f fff3c4 ea9969',3,0,'Gingham','Scallop','Lobster',0,'Sun Daisy'],
  ['Tulip market','Tulip','e97683 693348 ffe4e7 65afa2',9,2,'Stripes','Rounded','Pacifico',11,'Leaves Heart',5],
  ['Forget-me-not','Daisy','6098dc 2b4678 dfefff 8274c1',14,1,'Dots','Oval','Fredoka',2,'Flower Sun',8],
  ['Rose garden','Rose','c64363 7d2347 fde1e8 d86186',10,0,'Plain','Heart','Lobster',8,'Leaves Rose',2],
  ['Lavender puff','Puff','9970cb 663582 eee4fc 9d89dc',11,1,'Stars','Scallop','Pacifico',14,'Puff Star'],
  ['Daisy chain','Daisy','ec976c 7d3d2c fff1cd 73bdae',0,2,'Daisies','Square','Caveat',7,'Daisy Leaves',7]
 ]),
 ...collection(1,[
  ['Cloud nine','Winged','9575d1 493181 e5e4ff 75b9d8',14,2,'Stars','Scallop','Pacifico',9,'Moon Star',8],
  ['Berry stitches','Stitched','ce4169 7b2039 ffe2df e67682',0,0,'Gingham','Heart','Lobster',19,'Daisy Heart',7],
  ['Candy ribbons','Bow','ef779e 8a2b56 ffdef4 b48de4',15,1,'Stripes','Oval','Fredoka',1,'Heart Star'],
  ['Coral kisses','Classic','f17a69 963e36 ffebd6 f09566',10,0,'Hearts','Rounded','Caveat',5,'Love Sun',6],
  ['Mint valentine','Outline','439d8a 1d5755 dcf7f0 66babb',4,2,'Dots','Heart','Pacifico',13,'Heart Leaves'],
  ['Two of us','Double','ca528c 632d67 f1dffb c36f9a',3,1,'Plain','Scallop','Lobster',12,'Love Flower',4]
 ]),
 ...collection(2,[
  ['A for azalea','A','d65a8a 852244 ffe2ed a16fc2',0,0,'Daisies','Scallop','Pacifico',0,'Daisy Heart'],
  ['T for toffee','T','bf784d 693620 ffeccf dc965a',6,2,'Gingham','Rounded','Fredoka',11,'Star Teddy',5],
  ['B for blueberry','B','716bd4 403977 e6e8ff 878dde',7,1,'Dots','Oval','Lobster',4,'Moon Star',3],
  ['K for kiwi','K','7bb835 34552c ecf8cc 72b586',13,0,'Stripes','Square','Caveat',2,'Sun Leaves',8],
  ['P for peach','P','e97869 893244 ffe4d4 ef728d',15,2,'Hearts','Heart','Pacifico',15,'Love Heart'],
  ['R for rose','R','be4561 70243d f7dcde c77088',8,0,'Plain','Scallop','Lobster',8,'Rose Leaves',7],
  ['L for lemon','L','d6a027 714c23 fff6be 76bbb7',9,1,'Stars','Oval','Fredoka',9,'Sun Daisy',11]
 ]),
 ...collection(3,[
  ['Berry basket','Strawberry','e65374 852542 ffdee4 78ac7f',4,1,'Gingham','Scallop','Pacifico',3,'Leaves Daisy',8],
  ['Sprinkle shop','Donut','b279da 663179 f3defd e8849e',14,2,'Dots','Oval','Fredoka',17,'Star Heart'],
  ['Mint sundae','Ice cream','54b49e 255e59 d6f7ea 75b4e3',2,0,'Stripes','Scallop','Lobster',14,'Smiley Star',4],
  ['Cocoa break','Coffee','b87a5b 663628 fcead5 c88562',16,2,'Plain','Rounded','Pacifico',11,'Heart Teddy',5],
  ['Butter bakery','Croissant','d8954b 723b25 fff1cd e89b60',17,0,'Gingham','Square','Lobster',6,'Daisy Sun',9],
  ['Mango lassi','Mango','f49432 7b3d22 fff3bb 84b578',9,1,'Dots','Oval','Fredoka',9,'Sun Leaves',8],
  ['Melon picnic','Watermelon','e86677 803447 dbf4d9 f17b84',13,2,'Stripes','Rounded','Caveat',7,'Heart Leaves'],
  ['Cherry soda','Cherries','d74766 7e2f4f dff2ff 61a8d9',10,0,'Hearts','Heart','Pacifico',1,'Love Star',4]
 ]),
 ...collection(4,[
  ['Honeybee hive','Bee','d99a2c 744315 fff2bc f0b04a',9,1,'Daisies','Scallop','Fredoka',11,'Daisy Sun',8],
  ['Kitten nap','Round cat','a27dcf 573e72 e9e3fb ae96d6',17,0,'Stars','Oval','Pacifico',12,'Moon Star'],
  ['Puddle duck','Frog hat duck','59a8c3 215673 d4f4ff 79bda1',1,2,'Dots','Rounded','Lobster',13,'Sun Flower',4],
  ['Bunny kisses','Bunny','ed759e 8f2d54 ffe1ed e88cad',10,1,'Hearts','Heart','Pacifico',5,'Daisy Love'],
  ['Lily pond','Frog','48aa84 295839 ddf7de 55a698',2,0,'Plain','Oval','Fredoka',2,'Leaves Flower',8],
  ['Foxglove woods','Fox','d47542 793b28 ffe5cf c58154',16,2,'Stripes','Square','Caveat',6,'Leaves Star',5],
  ['Sunny capybara','Capybara','f2885f 863a2a ffecd1 69b2a0',14,1,'Gingham','Scallop','Lobster',0,'Sun Heart',3],
  ['Moon bunny','Bunny','7581d3 323977 e1e8ff 989de7',11,0,'Stars','Rounded','Pacifico',18,'Moon Star',7]
 ]),
 ...collection(5,[
  ['Puffer pals','Pufferfish','58adbe 18546b d8f6fa 4da7b4',7,0,'Stripes','Scallop','Lobster',6,'Smiley Sun',4],
  ['Peach octopus','Octopus','ed7e82 833750 ffe1e1 c487ca',1,1,'Dots','Oval','Fredoka',7,'Star Heart'],
  ['Coral reef','Clownfish','f38252 76372e d9f2f5 f38b66',13,2,'Plain','Rounded','Pacifico',2,'Star Sun',8],
  ['Fairy forest','Mushroom','d14f56 6b3233 e1f0cd 71af74',16,0,'Daisies','Scallop','Lobster',4,'Leaves Daisy',11],
  ['Lilac dragon','Dragon','a06dcc 49246c f3e0ff a078d9',2,1,'Stars','Rounded','Fredoka',14,'Moon Star',3],
  ['Sugar jelly','Jellyfish','db78b6 7d3264 fee4fa 828ed1',15,2,'Hearts','Heart','Pacifico',16,'Love Star'],
  ['Jade dragon','Dragon','42a790 174d42 d5f5e9 62bb98',5,0,'Dots','Oval','Caveat',17,'Star Leaves',2],
  ['Toadstool tea','Mushroom','ce644c 75342f ffe7ce d98463',11,2,'Gingham','Square','Lobster',11,'Flower Leaves',9]
 ]),
 ...collection(6,[
  ['Lucky pennies','Coin purse','4aa88d 215047 def4de 81b59d',18,0,'Dots','Scallop','Lobster',7,'Daisy Leaves',5],
  ['Love in lace','Lace heart','c74563 761f3d ffdfdf e37389',3,1,'Hearts','Heart','Lobster',19,'Rose Heart',6],
  ['Pocket tunes','Earbud case','8a7bdb 4e3a7c ebe6ff 9893e5',13,2,'Stars','Rounded','Fredoka',9,'Moon Love',8],
  ['Silk ballet','Thin bow','cb6493 832751 ffe2f0 e59cbf',14,0,'Plain','Oval','Pacifico',16,'Heart Flower',2],
  ['Pearl initial','Initial','d5608a 7f2a4a ffe8e7 b88fc9',8,2,'Stripes','Scallop','Pacifico',3,'Daisy Rose',3,'A'],
  ['Blue satin','Thick bow','709cd8 2a4c7d dceaff 80a8e4',15,1,'Gingham','Square','Fredoka',4,'Star Heart'],
  ['Velvet initial','Initial','9d68b5 622d61 f3e0f4 b275a8',6,0,'Daisies','Oval','Lobster',1,'Flower Heart',7,'M'],
  ['Gold thread','Thin bow','c58c3b 654124 fff2d4 e8aa6f',0,2,'Stars','Rounded','Caveat',18,'Sun Star',5]
 ]),
 ...collection(7,[
  ['Birthday parcel','Present','d95e92 873456 ffe0f0 af7edf',18,1,'Stars','Scallop','Fredoka',17,'Star Heart',10],
  ['Mirror magic','Mini mirror','a67cd9 563476 f2e6ff 9a87d1',8,2,'Dots','Oval','Pacifico',5,'Moon Star',3],
  ['Snow day','Winter mitten','5797cb 24456b def3fb 6493d7',12,0,'Stripes','Rounded','Lobster',12,'Star Teddy',7],
  ['Love letter','Valentine','d44b67 882740 ffdce9 ee6989',10,2,'Hearts','Heart','Pacifico',8,'Rose Love',10],
  ['Festival lights','Diwali','cd5378 7a284d ffe2cd e37562',9,0,'Daisies','Scallop','Lobster',14,'Sun Flower',8]
 ])
]
const onHome=()=>document.body.classList.contains('at-home')
const hasDraft=()=>!!lastDraft||snap()!==JSON.stringify({cards:defaults,linked:true,widthsLinked:true,unit:'mm',jobs:defaultJobs,included:defaultItems,assets:[]})||!!past.length
let homeFilter=-1
function templateSet(index){
 const {theme,accent,ink,paper,knit,pose,look,pattern,shape,font,initial,motifName,details,credit=0,thanks=0}=homeTemplates[index]
 const [hello,headline,message]=thankYouMessages[thanks]
 return defaults.slice(0,3).map((d,i)=>{
  const item={...d,theme,accent,ink,initial,paper:tint(paper,[0,.65,.36][i]),pattern:i===2?'Plain':pattern}
  if(motifName)item[themeCatalog[theme].key]=motifName
  if(details)item.detailKinds=Object.fromEntries(detailLabels[i].map((_,j)=>['detail'+j,details[j%details.length]]))
  if(i===1)Object.assign(item,{knit,pose,look,title:backMessages[credit]})
  else item.font=font
  if(i===2)Object.assign(item,{shape,hello,title:headline,sub:message})
  return item
 })
}
function homeSet(set,id){
 return '<span class="set-art" aria-hidden="true">'+set.slice(0,3).map((card,i)=>
  '<span class="mini-piece piece-no-'+i+'">'+art(card,i,id+'-'+i)+'</span>'
 ).join('')+'</span>'
}
function tableArt(){
 const thread='M-33 316 C10 286 77 334 51 366 C19 400 6 318 44 289 C92 253 118 311 183 282 Q289 227 389 234 C537 246 596 218 583 143 Q578 124 563 130 Q547 137 558 153 C581 187 608 141 647 162'
 const leaves=group(-4,0,.8,leaf,-47)+group(-1,1,.7,leaf,12)
 const blossom=(x,y,s,r)=>group(x,y,s,leaves+group(2,1,.89,flower('#ff94ad',true,6)),r)
 const bow=line('M0 0 C-54 -44 -73 -10 -52 0 Q-32 10 0 0 C40 -44 65 -32 55 -12 Q48 5 0 0 C-17 12 -5 34 -27 44 M0 0 Q25 2 29 36','#d95d79',7)
 return svg(
  line(thread,'#f28da8',4)+line(thread,'#ffced8',2).replace('<path ','<path stroke-dasharray="3 6" ')+
  group(49,110,.86,shine)+group(66,88,.44,shine)+group(540,284,.98,shine)+group(559,309,.52,shine)+
  group(509,93,.34,heart('#f66c91'),19)+group(518,369,.28,heart('#ef82a3'),-12)+
  blossom(83,394,.66,-34)+group(519,159,.71,stickers.Daisy.draw('#fffdf7'),24)+
  group(72,186,.31,heart('#f58caa'),-18)+group(325,422,.56,shine)+
  group(483,365,.64,bow,13),'0 0 600 460')
}
const galleryLabels=['All','Flowers','Love','Letters',...themeNames.slice(3)]
// Spread the eight collections across the grid, keeping each design's original id.
const galleryOrder=(()=>{
 const groups=[0,5,3,6,4,1,7,2].map(theme=>homeTemplates.map((_,i)=>i)
  .filter(i=>homeTemplates[i].theme===theme)
  .sort((a,b)=>Number(a<originalSets.length)-Number(b<originalSets.length)))
 const result=[]
 while(groups.some(list=>list.length)){
  for(const list of groups)if(list.length)result.push(list.shift())
  groups.push(groups.shift())
 }
 return result
})()
function normalizeQuery(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[- &]+/g,' ').trim()}
const galleryText=homeTemplates.map(({name,theme,motifName,pose,pattern,shape,font,look,initial})=>{
 const category=themeCatalog[theme]
 const monogram=theme===2||motifName==='Initial'
 return normalizeQuery([name,themeNames[theme],galleryLabels[theme+1],category?.label,motifName||category?.first,
  monogram?'monogram initial '+initial:'',makerPoses[pose].name,['high bun','puffs','loose curls'][look],
  pattern,shape,font].join(' '))
})
function fillSample(button){
 const index=Number(button.dataset.template)
 const view=button.querySelector('.sample-view')
 if(!view.firstChild)view.innerHTML=homeSet(templateSet(index),'template-'+index)
}
// Illustrations are full editable SVGs. Draw the next rows before they scroll into view.
const templateObserver=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting&&target.isConnected){
  fillSample(target)
  templateObserver.unobserve(target)
 }
},{rootMargin:'650px 0px'})
function paintGallery(){
 const terms=normalizeQuery($('#template-search').value).split(/\s+/).filter(Boolean)
 const matches=galleryOrder.filter(i=>{
  const {theme,initial,motifName}=homeTemplates[i]
  if(homeFilter!==-1&&theme!==homeFilter)return false
  return terms.every(word=>/^[a-z]$/.test(word)
   ?(theme===2||motifName==='Initial')&&initial.toLowerCase()===word
   :galleryText[i].includes(word))
 })
 const grid=$('#home-grid')
 templateObserver?.disconnect()
 $('#template-count').textContent=matches.length+(matches.length===1?' template':' templates')
 $('#template-empty').hidden=matches.length!==0
 grid.innerHTML=matches.map(i=>{
  const {name,accent,ink,paper}=homeTemplates[i]
  return '<button class="sample" data-template="'+i+'" aria-label="Preview '+esc(name)+'">'+
   '<span class="sample-view" style="background:'+tint(paper,.42)+'"></span>'+
   '<span class="sample-info"><span>'+esc(name)+'</span><span class="sample-colors" aria-hidden="true">'+
   [paper,accent,ink].map(a=>'<i style="background:'+a+'"></i>').join('')+'</span></span></button>'
 }).join('')
 for(const [i,button] of Array.from(grid.children).entries()){
  if(i<8||!templateObserver)fillSample(button)
  else templateObserver.observe(button)
 }
}
function paintHome(){
 $('#hero-preview').innerHTML='<span class="table-art">'+tableArt()+'</span>'+homeSet(cards,'hero')
 $('#start-design').innerHTML=icons.pencil+(hasDraft()?'Continue designing':'Start designing')
 paintGallery()
}
function previewTemplate(index){
 const {name,paper}=homeTemplates[index],set=templateSet(index)
 modal.innerHTML='<div class="sample-modal"><div class="between"><h2>'+name+'</h2>'+btn('close','x','Close preview')+'</div>'+
  '<div class="sample-view" style="background:'+tint(paper,.5)+'">'+homeSet(set,'preview-set')+'</div>'+
  '<p>'+(hasDraft()?'Your current design will stay in My designs.':'Customize all three pieces in the studio.')+'</p>'+
  '<div class="between">'+btn('cancel-template','x','Cancel','','Cancel')+btn('apply-template','pencil','Use template','primary','Use template')+'</div></div>'
 $('#cancel-template').onclick=()=>modal.close()
 $('#apply-template').onclick=()=>restoreDesign({cards:set,linked:true,unit,jobs:structuredClone(jobs),included:[...defaultItems]},true)
 modal.showModal()
}
function homeRoute(){
 const editor=location.hash==='#studio'
 if(modal.open)modal.close()
 document.body.classList.toggle('at-home',!editor)
 document.title=editor?'Loopberry Packaging Studio':'Loopberry · Handmade packaging'
 if(editor){
  render(true)
  window.scrollTo(0,0)
  bringIntoView()
 }else{
  paintHome()
  const section=location.hash==='#templates'?'templates':'home'
  for(const link of document.querySelectorAll('.home-links a')){
   if(link.hash==='#'+section)link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
  }
  document.getElementById(section).scrollIntoView({block:'start'})
 }
}
function showStudio(){
 location.hash='studio'
 // Render now so an imported design is saved even on a quick reload.
 homeRoute()
}
function initHome(){
 const home=$('#home')
 const heartLine=line('M4 28 C25 48 38 -2 63 9 C91 22 44 52 33 53 C31 44 4 -2 27 3 Q37 5 39 20','#e8618e',4)
 home.innerHTML=`
  <div class="home-head"><div class="home-wrap between">
   <a href="#home" class="home-logo row" aria-label="Loopberry home">${loopberryLogo('home-logo')}Loopberry</a>
   <div class="home-links row" role="navigation" aria-label="Main">
    <a href="#home">Home</a><a href="#templates">Templates</a><button id="my-designs">My designs</button>
   </div>
   <button id="home-print">${icons.printer}Print sheet</button>
  </div></div>
  <div class="home-hero">
   <div class="home-wrap hero-layout">
    <div class="home-copy">
     <h1>Little loops,<br><em>lots of love.</em>${svg(heartLine,'-3 -5 86 65')}</h1>
     <p>Create and print matching headers, back cards and thank-you cards for your handmade pieces.</p>
     <div class="home-actions row"><button class="primary" id="start-design"></button><button id="home-open">${icons.upload}Upload design</button></div>
    </div>
    <button id="hero-preview" aria-label="Edit your packaging set"></button>
   </div>
   <div class="scalloped-edge" aria-hidden="true"></div>
  </div>
  <div id="templates" class="home-wrap">
   <div class="template-heading">
    <h2 class="row">${svg(flower('#fe91ad',true,6))}Pick a template</h2>
    <label class="template-search row">${icons.search}<input id="template-search" type="search" autocomplete="off" placeholder="Search by name, motif or pose" aria-label="Search templates" aria-controls="home-grid"></label>
    <span id="template-count" role="status" aria-live="polite"></span>
    <div class="filters row" role="group" aria-label="Filter templates">
     ${galleryLabels.map((label,n)=>'<button data-filter="'+(n-1)+'" aria-pressed="'+(homeFilter===n-1)+'">'+label+'</button>').join('')}
    </div>
   </div>
   <div id="home-grid"></div>
   <div id="template-empty" hidden><p>No templates match your search.</p><button id="show-all-templates">Show all templates</button></div>
  </div>
  <footer class="home-wrap between"><span class="row">${svg(heart('#ea7499'))}Made by Aadhya</span><a href="#home">Back to top</a></footer>`
 $('#template-search').oninput=paintGallery
 $('#show-all-templates').onclick=()=>{
  $('#template-search').value=''
  $('[data-filter="-1"]').click()
  $('#template-search').focus()
 }
 $('#my-designs').onclick=openDesignMenu
 $('#home-open').onclick=()=>{openDesignMenu();$('#design-file').click()}
 $('#home-print').onclick=sheetMenu
 $('#hero-preview').onclick=$('#start-design').onclick=showStudio
 home.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const {filter,template}=button.dataset
  if(filter!==undefined){
   homeFilter=+filter
   for(const el of home.querySelectorAll('[data-filter]'))el.setAttribute('aria-pressed',el===button)
   paintGallery()
  }
  if(template!==undefined)previewTemplate(+template)
 })
 window.addEventListener('hashchange',()=>{if(location.hash==='#studio'&&!onHome())return;homeRoute()})
 homeRoute()
}
