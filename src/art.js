const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const group=(x,y,scale,content,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`
const circle=(x,y,r,f,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`
const path=(d,f='none',s='none',w=0,more='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${more}/>`
const line=(d,s,w=3)=>path(d,'none',s,w)
const tint=(c,a)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-Math.abs(a))+255*Math.max(0,a)).toString(16).padStart(2,'0')).join('')
function yarn(c,id,mark=false,brand=false){
 const edge=brand?'#b73261':tint(c,-.29)
 const shade=brand?'#c54170':tint(c,-.23),light=tint(c,.57)
 const rim=mark?4.5:3.6
 // Lay successive bands over the previous winding. All highlights terminate
 // under the final circular stroke, even when the mark is rotated for a card.
 function wrap(d,fill,dx,dy){
  return path(d,fill,shade,mark?3.6:3.1)+
   '<g transform="translate('+dx+' '+dy+')">'+line(d,light,mark?2.9:2.6)+'</g>'
 }
 const winding=
  rep(4,i=>wrap('M-67 '+(-21+15*i)+' Q-22 '+(-47+15*i)+' 55 '+(-37+15*i),'none',0,4))+
  rep(7,i=>wrap('M-65 '+(45+18*i)+' Q-35 '+(-41+14*i)+' 57 '+(-62+10*i)+' V160 H-65Z',c,1.7,3.6))+
  rep(3,i=>wrap('M'+(51+16*i)+' -58 Q'+(5+16*i)+' -15 '+(13+16*i)+' 62 H114 V-58Z',c,4,1))
 return '<defs><clipPath id="'+id+'-wool">'+circle(0,0,47,'white')+'</clipPath></defs>'+
  '<g clip-path="url(#'+id+'-wool)">'+circle(0,0,47,c)+winding+'</g>'+
  circle(0,0,47,'none','stroke="'+edge+'" stroke-width="'+rim+'"')
}
function yarnMark(id,color,brand=false){
 const tail=line('M1 42 C35 64 56 39 71 27 C88 12 96 -8 83 -6 C76 -5 71 4 70 10 C65 -2 52 -2 55 9 C59 24 86 36 98 26',brand?'#b73261':tint(color,-.29),5)
 return tail+yarn(color,id,true,brand)
}
function loopberryLogo(id){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-53 -54 157 111" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Loopberry">'+yarnMark(id,'#f2749d',true)+'</svg>'
}
function flower(c,detail=false,n=6){
 return rep(n,i=>group(0,0,1,path('M0 1 C-43 -16 -20 -54 0 -50 C22 -52 41 -13 0 1',c,tint(c,-.14),1.3)+(detail?line('M-5 -13 Q-22 -39 -4 -44 M1 -15 Q11 -26 7 -38 M10 -16 Q24 -36 12 -43',tint(c,.45),2.5):''),i*360/n))+circle(0,0,detail?17:14,'#ffca56')+(detail?rep(8,i=>group(0,0,1,circle(0,-11,3,'#ffe999'),45*i))+circle(0,0,5,'#fff0a9'):'')
}
const heartOutline='M0 43 C-8 34 -55 3 -46 -23 Q-34 -56 0 -26 Q34 -56 46 -23 C55 3 8 34 0 43Z'
const heart=c=>path(heartOutline,c,tint(c,-.15),2)
const leaf=path('M0 0 Q3 -48 45 -52 Q53 -2 0 0','#78ac75')+line('M0 0 L30 -35','#548356',2)
const shine=path('M0 -22 Q3 -2 17 0 Q3 2 0 22 Q-3 2 -17 0 Q-3 -2 0 -22','#ffb337')
function sunflower(color){
 const ring=(shade,turn)=>rep(9,i=>group(0,0,1,
  path('M-7 -14 Q-19 -36 0 -50 Q18 -36 7 -14Z',shade,'#d78822',1.6)+
  line('M0 -21 Q-3 -28 0 -40','#ffed9f',2.2),40*i+turn))
 return ring('#f5a62a',20)+ring('#ffcf43',0)+circle(0,0,22,'#884725')+
  circle(0,0,18,'#a7602c')+rep(11,n=>group(0,0,1,circle(0,-14,2.4,'#ffc35e'),n*360/11))+
  rep(6,n=>group(0,0,1,circle(0,-7,2.2,'#673319'),n*60))+circle(0,0,3,'#f7b15d')
}
function wingedHeart(c){
 const wing=path('M-10 -5 Q-33 -6 -51 -28 Q-58 -15 -45 -6 Q-53 -4 -48 3 Q-44 9 -35 10 Q-43 14 -36 19 Q-26 25 -11 17Z','#fffdf8',tint(c,-.23),3)+
  line('M-45 -6 Q-37 0 -28 0 M-35 10 L-26 10',tint(c,.25),2.7)
 return wing+'<g transform="scale(-1 1)">'+wing+'</g>'+group(0,3,.67,heart(c))
}
function ribbonHeart(c){
 const bow=tint(c,.62),edge=tint(c,-.34)
 return group(0,5,.94,heart(c))+
  path('M-3 -11 L-20 10 L-11 7 L-9 14 L1 -7 L11 13 L14 6 L23 9 L4 -14Z',bow,edge,2)+
  path('M0 -18 C-38 -52 -35 -8 -25 -7 Q-12 -6 0 -15 C38 7 37 -52 0 -18Z',bow,edge,2.5)+
  line('M-16 -20 L-6 -17 M7 -17 L18 -20',tint(c,-.08),2.5)+
  circle(0,-16,6,'#ffd05c','stroke="'+edge+'" stroke-width="2"')
}
/*charms*/
const motifStyles=[
 {key:'flowerStyle',label:'Flower style',first:'Blossom',draw:{
  Blossom:c=>group(7,15,1,leaf,21)+group(9,15,.83,leaf,69)+group(-15,19,.92,leaf,-112)+group(0,-5,.91,flower(c,true,5),-14),
  Daisy:daisy,Tulip:tulip,Puff:puff,Rose:rose,Sunflower:sunflower
 }},
 {key:'heartStyle',label:'Heart style',first:'Double',draw:{
  Double:c=>heart(c)+group(26,19,.48,heart('#ffb2c4'),12),
  Classic:c=>heart(c)+line('M-34 -14 Q-31 -26 -20 -27',tint(c,.6),5),
  Outline:c=>group(0,0,.91,path(heartOutline,'none',c,10)),
  Stitched:c=>heart(c)+group(0,-3,.79,path(heartOutline,'none','#fff9f3',3.6,'stroke-dasharray="6 6"')),
  Winged:wingedHeart,Bow:ribbonHeart
 }}
]
// Retain the original theme IDs so saved designs and locked layers keep their artwork.
const themeCatalog=[...motifStyles,null,...charmGroups]
const themeNames=['Flower','Love','Letter',...charmGroups.map(group=>group.name)]
const motifOptions=themeCatalog.filter(Boolean)
const isMotifOption=key=>motifOptions.some(group=>group.key===key)
function motif(c){
 if(c.theme===2)return `<text text-anchor="middle" y="34" font-family="Fredoka" font-size="106" fill="${c.accent}" stroke="${tint(c.accent,-.22)}" stroke-width="3">${esc(c.initial)}</text>`
 const {key,draw,first}=themeCatalog[c.theme]
 return draw[c[key]??first](c.accent,c)
}
const makerPoses=[
 {name:'Crocheting'}, {name:'Playing',eyes:'open'}, {name:'Silly face',eyes:'silly',mouth:'tongue'}, {name:'Hand heart'},
 {name:'Finger heart',eyes:'wink'}, {name:'Clock it',eyes:'side',mouth:'smirk'},
 {name:'Thinking',eyes:'up',mouth:'hmm'}, {name:'Big eyes',eyes:'big',mouth:'o'}, {name:'Hair twirl',eyes:'side'},
 {name:'Waving',eyes:'open',mouth:'laugh'}, {name:'Air kiss',eyes:'wink',mouth:'kiss'},
 {name:'Shy peek',eyes:'peek'}, {name:'Teddy hug',eyes:'hearts'}, {name:'Peace sign',eyes:'wink',mouth:'laugh'},
 {name:'Happy dance',mouth:'laugh'}, {name:'Face frame'}, {name:'Reading',eyes:'down'},
 {name:'Sleepy',eyes:'sleep',mouth:'o'}, {name:'Just for you',eyes:'big'}
]
function expression(pose,ink,cocoa){
 const {eyes,mouth}=makerPoses[pose]
 const eyelid=path('M247 309 Q265 276 294 297 Q297 303 290 302 Q268 295 253 316 Q244 320 247 309','#211317')
 const other=path('M331 284 Q345 259 371 273 Q375 280 369 280 Q351 274 336 289 Q329 292 331 284','#211317')
 const eyesAt=[[274,304],[353,281]]
 const glint=(x,y,r=11)=>circle(x,y,r,'#2c1816')+circle(x+3,y-5,4,'white')
 const gaze=(x,y,dx,dy,r)=>circle(x,y,r,'#fffdf5','stroke="#371d22" stroke-width="4"')+
  circle(x+dx,y+dy,r*.8,'#643929')+circle(x+dx,y+dy-1,r*.6,'#291925')+
  circle(x+dx-4,y+dy-5,r*.27,'#fff')+circle(x+dx+5,y+dy+4,r*.15,'#fff7cf')
 let look=eyelid+other
 if(eyes==='open')look=eyesAt.map(([x,y])=>glint(x,y)).join('')
 if(eyes==='wink')look=glint(273,302,14)+other
 if(eyes==='silly')look=eyelid+line('M367 265 L337 283 L368 286',ink,8)
 if(eyes==='sleep')look=line('M253 300 Q271 317 292 291 M336 280 Q354 291 368 270','#311d25',7)
 if(eyes==='hearts')look=eyesAt.map(([x,y])=>group(x,y,.41,heart('#e72e64'),-12)).join('')
 if(eyes==='peek')look=eyelid+gaze(351,280,0,-2,16)
 if(eyes==='big')look=gaze(272,302,1,-1,22)+gaze(351,280,-1,-1,20)
 if(['up','side','down'].includes(eyes)){
  const [dx,dy]={up:[4,-5],down:[-1,5],side:[6,1]}[eyes]
  look=eyesAt.map(([x,y])=>gaze(x-2,y,dx,dy,15)).join('')
 }
 let smile=line('M296 332 Q324 349 347 318','#9f3932',6)
 if(mouth==='tongue')smile=path('M294 328 Q323 341 349 314 Q344 355 307 347Z','#812e31',cocoa,4)+path('M318 341 Q331 331 344 333 C356 356 331 363 318 341','#ff8186','#993b42',3)
 if(mouth==='laugh')smile=path('M292 329 Q323 337 349 314 Q346 354 321 351 Q300 349 292 329Z','#702433',cocoa,4)+path('M307 343 Q323 331 339 339 Q325 357 307 343','#ff8a91')
 if(mouth==='o')smile=circle(322,334,11,'#983334')+circle(324,339,5,'#fc9b98')
 if(mouth==='smirk')smile=line('M309 335 Q335 337 345 318 M341 317 L350 319','#94362e',5)
 if(mouth==='hmm')smile=line('M309 335 Q319 324 333 328','#983731',6)
 if(mouth==='kiss')smile=line('M315 324 Q345 319 325 330 Q347 335 321 344','#c54756',6)
 return look+line('M322 303 q4 3 7 0','#c97050',3.5)+smile
}
function girl(c,id){
 const hair=c.hair,skin=c.skin,knit=c.knit||c.accent
 const ink=tint(hair,-.55), lock=tint(hair,-.25), warm=tint(hair,.22), edge=tint(knit,-.5)
 const blend=(base,other,amount)=>'#'+[1,3,5].map(i=>Math.round(parseInt(base.slice(i,i+2),16)*(1-amount)+parseInt(other.slice(i,i+2),16)*amount).toString(16).padStart(2,'0')).join('')
 const cocoa=blend(skin,'#45161b',.84),shadow=blend(skin,'#ba401f',.53)
 const paint=name=>'url(#'+id+'-'+name+')'
 const gradient=(name,stops,radial=false)=>{
  const tag=radial?'radialGradient':'linearGradient'
  return `<${tag} id="${id}-${name}" ${radial?'':'x2="25%" y2="100%"'}>${stops.map(([offset,color,opacity=1])=>`<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</${tag}>`
 }
 const defs='<defs>'+
  gradient('skin',[[0,tint(skin,.24)],[.76,skin],[1,blend(skin,shadow,.47)]],true)+
  gradient('blush',[[0,'#ff785c',.84],[1,'#fc694e',0]],true)+
  gradient('hair',[[0,warm],[.48,hair],[1,lock]])+
  gradient('sweater',[[0,tint(knit,.36)],[.45,tint(knit,.15)],[1,tint(knit,-.12)]])+
  gradient('thread',[[0,tint(knit,.35)],[.6,knit],[1,tint(knit,-.29)]],true)+
  gradient('neck',[[0,shadow],[.38,shadow],[.8,skin]])+
  '</defs>'
 const strand=(d,width=5)=>line(d,ink,width)
 const silk=(d,width=4)=>line(d,warm,width)
 const curl=(d,width=8)=>strand(d,width)+line(d,hair,width*.54)
 const bun=path('M136 219 C109 213 103 179 123 157 Q128 146 140 140 C141 110 172 92 201 102 C224 82 263 85 276 109 Q296 130 276 159 L180 218 Q155 225 136 219Z',paint('hair'),ink,7)+
  strand('M141 139 Q138 182 175 188 M201 102 Q227 117 224 159 M227 95 Q267 106 263 149 M123 157 Q116 192 154 205 M156 131 Q185 105 210 157 M163 139 Q182 124 202 161',6)+
  silk('M148 144 Q150 98 191 112 M161 124 Q183 102 205 133 M130 162 Q127 187 153 194 M145 157 Q150 173 159 174 M222 105 Q246 105 249 133 M237 96 Q264 99 273 122',5)+
  curl('M127 216 C95 206 85 172 108 146 M139 139 C138 106 173 88 199 95 M202 104 C211 77 277 75 289 117 Q295 143 276 159 M280 161 Q318 136 296 104',5)+
  rep(7,i=>group(175+i*14,206-48*Math.sin(i*.26),1,
   circle(0,0,13+(i%2)*2,tint(knit,.24),'stroke="'+tint(knit,-.18)+'" stroke-width="2"')+circle(-3,-4,5,tint(knit,.6))+circle(4,4,3,knit)))
 const backHair=path('M238 358 Q169 378 135 315 C112 276 136 228 174 209 C194 193 235 160 276 163 Q341 158 383 238 L361 275 L232 350Z',paint('hair'),ink,7)+
  silk('M139 260 Q128 312 192 347 M143 279 Q146 306 184 321 M295 166 Q331 171 355 202')+
  curl('M154 216 C101 190 60 227 83 266 M151 229 C115 233 113 338 146 339 M275 169 Q342 144 359 207 M351 202 Q425 225 405 278',5)
 const back=c.look===0?bun:c.look===1?
  group(-61,293,.77,bun,-60)+group(534,97,.78,bun,124):
  path('M160 233 C59 266 121 324 85 369 C45 419 92 494 169 481 C200 515 282 481 304 456 Q423 493 449 409 C464 355 423 346 422 293 Q410 191 308 185Z',paint('hair'),ink,7)+
  curl('M135 267 C81 334 122 353 81 397 Q59 432 103 452 M385 252 C438 295 392 323 437 365 Q488 422 424 436',7)+
  silk('M141 333 C175 398 65 397 128 457 M158 344 C191 405 125 404 142 435 M394 319 C388 351 431 373 416 404 M389 362 Q410 394 385 410',6)
 const face=path('M211 305 Q200 231 290 190 C335 196 386 256 386 306 C386 355 327 391 267 368 Q247 360 228 346Z',paint('skin'),cocoa,6)+
  path('M229 300 C244 269 305 248 304 206 Q346 238 367 248 L318 187 L210 232Z',shadow,'none',0,'opacity=".32"')+
  circle(265,326,34,paint('blush'))+circle(361,302,29,paint('blush'))+
  path('M244 277 Q258 252 280 265 Q261 263 244 277 M327 250 Q341 228 361 247 Q346 241 327 250',ink,ink,3)+
  expression(c.pose,ink,cocoa)
 const fringe=path('M214 341 C141 314 120 262 169 214 Q213 167 271 162 C302 152 326 193 364 218 Q393 236 388 276 Q368 241 335 229 Q313 217 299 196 C296 241 261 243 237 274 Q214 292 234 334Z',paint('hair'),ink,7)+
  strand('M235 271 Q284 228 286 185 M177 210 C133 306 267 265 265 181 M202 192 C181 252 250 226 256 186 M151 248 C134 314 212 299 242 251 M312 183 C330 201 375 222 380 254',5)+
  silk('M162 235 C144 303 241 288 268 215 M163 284 Q192 315 232 273 M195 211 Q195 259 247 217 M211 197 Q219 218 239 205 M269 199 Q268 226 238 244 M326 207 Q367 229 372 241',4)+
  path('M229 344 Q224 318 205 321 C178 326 189 366 218 362 Q229 358 229 344',skin,cocoa,5)+
  line('M200 343 Q199 332 208 334 Q217 336 213 345',shadow,5)+
  curl('M140 235 C105 265 67 311 114 344 C156 374 95 400 130 397',8)+
  curl('M134 242 C82 349 153 303 125 371 M237 277 C211 304 261 350 217 369 Q200 383 223 400 M226 313 Q247 342 230 367',5)+
  curl('M377 249 C385 282 452 284 416 333 Q391 367 405 381 M385 281 C435 319 380 337 403 369',7)
 const head=backHair+face+fringe
 const sparkle=path('M440 239 Q435 230 450 198 Q456 187 463 199 Q464 204 446 239Z M459 258 L491 219 Q506 212 504 228 L463 262Z M469 279 Q480 264 505 267 Q517 275 503 278Z','#ffb726')
 const neck=path('M270 353 Q273 394 262 402 L218 403 Q264 483 361 420 Q323 417 324 401 L324 358Z',paint('neck'),cocoa,6)
 const cloth=(d)=>path(d,paint('sweater'),edge,6)
 const seam=(d)=>line(d,tint(knit,-.26),5)
 const gleam=(d)=>line(d,tint(knit,.53),4)
 const hand=d=>path(d,paint('skin'),cocoa,6)
 const base=cloth('M139 581 Q124 511 167 436 Q183 394 220 402 Q244 441 302 441 Q341 442 347 405 Q411 394 435 464 L457 577 Q427 614 139 593Z')+
  line('M210 407 C240 460 343 476 359 410',tint(knit,-.23),12)+
  gleam('M210 405 C240 456 343 471 358 408')+
  seam('M199 458 Q217 507 194 535 M398 451 Q372 481 380 510')+
  gleam('M189 435 L200 449 L205 430 M379 425 L387 438 L393 425 M166 474 l8 14 7 -16 M404 475 l9 11 6 -13')
 const wool=(x,y,size)=>group(x,y,size,
  circle(0,0,80,paint('thread'),'stroke="'+edge+'" stroke-width="6"')+
  ['M-79 -6 Q-20 5 -6 79','M-78 -23 Q-8 -12 14 78','M-71 -39 Q10 -30 32 73','M-58 -54 Q27 -46 49 62','M-39 -69 Q40 -61 70 38','M-46 10 Q-71 29 -51 59','M-33 24 Q-53 43 -33 72','M-19 41 Q-35 51 -20 76','M-12 -78 Q16 -76 48 -49','M47 -32 L63 -47 M60 -13 L76 -26 M70 7 L80 -3'].map(d=>line(d,edge,6)+group(0,6,1,line(d,tint(knit,.48),3.8))).join(''))
 const strandEnd='M398 534 C467 610 547 607 592 579 C644 545 662 620 595 614 Q544 601 520 586'
 const yarnBall=c.ball?wool(517,509,1)+line(strandEnd,tint(knit,-.24),11)+line(strandEnd,tint(knit,.36),4):''
 const fabric=path('M242 600 C263 547 262 486 331 479 Q390 478 419 599',tint(knit,.69),tint(knit,-.32),5)+
  rep(5,row=>{
   const count=3+row
   return rep(count,col=>group(331+(col-(count-1)/2)*21,499+row*22,1,
    line('M-9 -6 Q-7 1 0 8 Q7 0 9 -6',tint(knit,-.12),8)+
    line('M-7 -8 Q-3 1 1 4 Q6 -2 8 -8',tint(knit,.89),6)))
  })
 const crochet=cloth('M176 420 C150 459 70 550 93 582 Q102 605 197 598 Q230 593 254 539 L213 502 C151 507 155 534 111 539')+
  seam('M199 507 Q194 550 225 567 M177 521 L202 583 M109 562 Q147 537 170 533 M125 589 Q158 573 182 560')+
  gleam('M185 519 L210 578 M178 539 L195 578 M103 568 Q149 544 161 541 M138 589 L182 565')+
  yarnBall+fabric+
  line('M300 504 L362 436 Q371 430 372 438 L367 444',cocoa,14)+line('M300 504 L362 436 Q371 430 372 438 L367 444','#f8e9d8',7)+
  hand('M224 554 Q204 535 211 508 L253 470 Q270 451 310 469 C333 478 323 493 309 488 L285 481 Q321 496 305 505 L276 495 Q302 506 290 518 L270 510 Q245 541 224 554Z')+
  line('M283 483 L300 490 M277 496 L291 503 M269 510 L281 515',shadow,4)+
  hand('M339 492 Q347 468 377 473 C396 473 418 520 409 536 Q397 523 388 504 L364 505 Q353 500 371 489 Q341 503 339 492Z')+
  line('M364 499 Q380 489 390 503',shadow,4)
 const mirror=body=>'<g transform="translate(580 0) scale(-1 1)">'+body+'</g>'
 const both=body=>body+mirror(body)
 const hearts=both(cloth('M164 451 Q78 564 150 594 Q201 612 256 552 L228 505 Q204 506 167 536')+
  seam('M222 506 Q205 523 249 562 M211 516 Q196 533 236 569')+
  hand('M218 510 C241 455 259 451 284 473 Q298 490 282 491 Q260 473 253 499 Q250 508 289 532 Q297 545 288 553 Q238 531 234 540 Q218 531 218 510Z'))+
  group(290,506,.43,heart('#ed5579'))
 const playful=both(cloth('M169 443 Q121 484 148 585 Q210 619 240 555 L197 429Z')+
  hand('M159 460 Q140 448 144 428 L122 383 Q123 369 135 377 L159 414 L160 378 Q170 362 176 381 L178 414 Q208 419 189 455Z')+
  seam('M157 465 L198 444 M156 477 L201 456')+gleam('M155 471 L199 449'))+
  group(292,509,.49,heart('#fff5ef'))
 const playing=cloth('M163 436 L141 465 L109 430 L71 459 Q116 627 204 523 M405 439 L440 482 L470 439 L509 467 C495 602 411 585 381 526')+
  hand('M81 451 Q52 420 55 397 Q57 386 66 395 L87 413 Q81 387 92 391 L110 431Z')+
  hand('M472 442 Q460 391 473 393 L487 412 C521 390 530 414 500 456Z')+
  seam('M79 471 L119 444 M464 458 L502 477')+
  group(79,357,.7,flower('#ffcc58',true))+
  (c.ball?wool(506,344,.74)+line('M553 376 Q588 391 566 438 Q546 491 591 474',knit,7):'')
 const arm=(d,cuff)=>cloth(d)+seam(cuff)+group(0,10,1,gleam(cuff))
 const resting=arm('M165 443 Q107 500 113 556 C116 606 169 610 234 585 L226 532 L179 535','M201 535 L207 590')+
  hand('M227 538 Q263 527 279 545 Q303 586 231 581Z')+line('M266 555 L280 561 M262 568 L276 571',shadow,3)
 const raised=arm('M392 450 Q406 473 419 495 L432 422 L494 431 C494 575 459 620 404 578 Q369 556 365 516','M432 439 L493 448')
 const gold='#ffae20'
 const ping=(x,y,a=0)=>group(x,y,1,line('M-14 -22 L-24 -46 M6 -26 L11 -57 M23 -15 L45 -37',gold,9),a)
 const joy=(x,y,s=.5)=>group(x,y,s,heart('#fa5782'),14)
 const stitch=(x,y,s=1)=>group(x,y,s,line('M-26 0 l8 11 8 -11 M-6 0 l8 11 8 -11 M14 0 l8 11 8 -11',tint(knit,.66),5))
 const raisedHand=hand('M438 424 L422 397 L402 383 C395 373 405 365 416 372 L431 382 L423 342 Q428 325 438 339 L448 367 L446 327 Q454 312 461 328 L465 365 L475 333 Q489 325 489 343 L481 372 L497 354 Q513 349 510 365 L496 396 L481 430Z')+
  line('M430 382 Q454 379 459 402',shadow,4)
 const cheeks=arm('M180 434 C132 477 108 549 154 581 C197 612 253 581 251 524 L239 417 L177 421 L173 493','M179 441 L240 436')+
  hand('M189 420 Q178 392 191 367 L221 327 C229 318 240 329 232 340 L221 357 L249 338 Q263 339 255 353 L235 371 Q269 337 270 357 L250 387 Q241 402 231 417Z')+
  line('M221 357 L209 373 M235 371 L224 385',shadow,4)
 const hug=arm('M157 452 Q94 538 153 576 Q196 603 260 579 L248 525 L190 520','M227 526 L236 582')+
  hand('M246 525 C289 510 313 541 286 548 Q298 576 256 574Z')+line('M286 548 L272 547 M287 560 L273 560',shadow,3)
 const twirling=raised+
  curl('M392 270 C476 298 393 353 456 364 C506 374 476 412 441 400',12)+
  hand('M440 424 C425 408 427 379 446 364 L458 339 Q474 327 474 348 L464 378 Q496 373 490 407 L480 429Z')+
  line('M464 378 Q440 393 463 402 M478 381 L474 399',shadow,4)+
  curl('M421 330 C411 363 458 378 474 364 C518 342 498 432 463 425 Q435 416 452 400',9)
 const highFive=arm('M176 425 L116 346 L56 383 Q109 602 186 551 L209 504','M66 396 L125 361')+
  hand('M61 380 C31 367 16 322 36 312 Q37 296 55 296 Q60 283 76 293 Q94 285 100 307 Q126 318 110 352Z')+
  line('M36 313 L47 334 M56 297 L64 320 M77 293 L85 315 M100 309 Q75 309 67 338',shadow,4)
 const gift=path('M194 473 H386 V590 H194Z','#fdacba','#993f60',6)+
  path('M182 452 H398 V486 H182Z','#ffced1','#993f60',5)+
  path('M271 452 H309 V590 H271Z','#e44973')+
  path('M289 449 C155 431 221 336 289 449 C360 338 424 434 289 449Z','#f96486','#a3274e',6)+
  circle(290,444,18,'#cf345e')+group(290,538,.51,heart('#fff8db'))
 const book=path('M291 485 Q233 449 175 457 L189 565 Q247 566 291 596 Q340 564 396 565 L405 457 Q340 448 291 485Z','#fff6de','#704442',5)+
  path('M291 498 Q234 461 157 466 L169 576 Q231 574 291 604 Q348 574 412 576 L424 466 Q345 461 291 498Z','#74b9a7','#205b60',6)+
  line('M291 498 L291 599','#205b60',6)+group(355,525,.51,flower('#fff7dc'))+
  line('M206 496 l46 10 M210 514 l33 7','#fff6db',6)
 const holdSide=arm('M160 445 C57 530 120 599 173 586 L175 533 L147 525','M149 533 L148 584')+
  hand('M154 532 Q166 495 202 515 Q220 527 201 535 Q220 550 201 557 Q198 575 158 566Z')+
  line('M201 535 L181 535 M201 557 L180 554',shadow,4)
 function newPose(){
  switch(c.pose){
   case 4:
    return resting+raised+
     hand('M436 424 L427 390 Q424 368 447 359 L424 328 C414 310 433 301 445 315 L482 358 Q510 372 492 405 L479 428Z')+
     hand('M430 400 Q416 374 440 351 L470 314 C483 299 500 315 489 330 L454 377 Q472 389 457 401')+
     line('M481 361 L460 380 M492 375 L473 392 M493 392 L484 404',shadow,4)+
     joy(453,273,.69)+group(399,214,.82,shine)
   case 5:
    return resting+raised+
     hand('M436 421 Q402 403 413 374 L416 324 Q423 310 432 328 L441 359 L447 303 Q456 282 466 304 L465 348 Q496 319 518 331 L536 340 C553 353 539 365 525 357 L501 353 L476 376 L530 372 C548 371 549 389 533 393 L497 405 L480 429Z')+
     line('M441 358 L437 378 M465 348 L460 363 M476 376 Q453 388 460 407',shadow,4)+
     ping(544,363,83)+stitch(293,492)
   case 6:
    return resting+
     arm('M401 426 C522 531 421 639 354 568 L293 435 L355 407 L396 487','M303 453 L363 423')+
     hand('M305 431 L287 402 Q284 381 304 378 L337 347 Q352 336 356 351 L332 380 Q366 379 349 412Z')+
     line('M331 381 L316 395 M345 389 L328 407',shadow,4)+
     line('M440 189 C449 136 533 144 513 194 Q506 209 479 220 L481 237',edge,14)+circle(484,264,9,knit)
   case 7:
    return both(cheeks)+group(480,250,1.65,shine)+group(518,203,.9,shine)+group(70,306,.9,shine)
   case 8:
    return resting+twirling+group(482,256,.76,flower('#ffd159'))+stitch(299,483)
   case 9:
    return resting+raised+raisedHand+line('M489 292 Q530 304 532 338 M509 277 Q549 292 555 322',gold,7)+stitch(294,480)
   case 10:
    return mirror(resting)+arm('M161 445 C62 566 172 638 224 546 L296 421 L239 389 L155 494','M231 407 L286 442')+
     hand('M244 395 L257 365 L305 342 C322 334 333 347 319 358 L295 371 L324 361 Q342 361 333 375 L307 388 L325 386 Q343 391 325 402 L289 418Z')+
     line('M295 371 L279 379 M307 388 L288 393',shadow,4)+joy(439,317,.54)+joy(502,255,.79)+joy(429,203,.35)
   case 11:
    return cheeks+mirror(cheeks)+
     hand('M193 392 Q169 367 194 321 L226 282 Q239 273 245 284 L222 323 L267 270 Q283 263 285 279 L247 320 L294 288 Q311 290 301 305 L262 336 L292 321 Q309 324 296 339 L241 383Z')+
     line('M222 323 L213 341 M247 320 L230 340 M262 336 L243 352',shadow,4)+joy(465,239,.56)
   case 12:
    return circle(290,556,57,'#d49468','stroke="#754739" stroke-width="5"')+
     both(circle(232,567,31,'#edba88','stroke="#754739" stroke-width="5"'))+
     group(290,462,1.88,plush('#e3a773',false))+both(hug)+joy(457,245,.65)+joy(511,195,.4)
   case 13:
    return resting+raised+hand('M438 424 Q414 401 427 374 L426 303 Q432 287 443 301 L460 359 L486 299 Q502 289 504 307 L482 369 Q510 378 481 429Z')+
     line('M431 381 Q466 353 472 376 L448 396 M483 373 L469 395 M492 383 L481 405',shadow,5)+
     group(524,273,1,shine)+group(289,500,.6,stickers.Star.draw('#ffcd56'))
   case 14:
    return both(highFive)+group(289,512,.8,heart('#ffe294'))+
     path('M456 211 V137 L549 113 V192 L534 194 V141 L470 158 V212Z',edge)+circle(442,211,26,edge)+circle(521,194,24,edge)+ping(77,269,-15)
   case 15:
    return both(arm('M174 448 C60 561 177 634 209 568 L217 412 L156 405 L150 488','M157 426 L215 436')+
     hand('M158 409 Q124 373 133 333 C137 315 149 324 154 343 Q165 365 193 376 L240 365 Q261 364 258 378 L214 415Z')+
     line('M151 361 Q163 382 185 386',shadow,4))+
     group(60,286,.75,flower('#fc91af'))+group(480,220,.86,flower('#ffbf48'))+group(291,500,.57,flower('#fff3cc'))
   case 16:
    return book+both(holdSide)+line('M254 478 L257 522 L245 511 L235 519 L233 472','#e44e75',7)+group(468,226,1.1,shine)
   case 17:
    return path('M145 458 Q116 420 157 430 Q284 458 422 427 Q460 418 437 461 L442 562 Q465 606 425 595 Q288 582 149 603 Q110 611 139 565Z','#c0b2f6','#694e9a',6)+
     group(290,505,.87,stickers.Moon.draw('#ffde77'))+both(hug)+
     line('M429 235 L468 224 L443 272 L480 261 M476 154 L535 139 L492 205 L554 191','#6761b5',10)
   case 18:
    return gift+both(holdSide)+ping(446,285,41)+joy(91,367,.49)
  }
 }
 const body=[crochet,playing,playful,hearts][c.pose]??newPose()
 const centered=c.pose===0&&c.ball?355:291
 const size=c.look===0?.343:.324
 return defs+group(-centered*size,-365*size,size,back+neck+base+head+(c.deco&&c.pose<4?sparkle:'')+body)
}
function outline(type,w,h,m=0){
 let x=w/2-m,y=h/2-m
 if(type==='Oval')return `M${x} 0 A${x} ${y} 0 1 0 ${-x} 0 A${x} ${y} 0 1 0 ${x} 0Z`
 if(type==='Heart')return `M0 ${y} C${-.16*x} ${.78*y} ${-x} ${.26*y} ${-x} ${-.37*y} C${-x} ${-1.05*y} ${-.42*x} ${-1.19*y} 0 ${-.78*y} C${.42*x} ${-1.19*y} ${x} ${-1.05*y} ${x} ${-.37*y} C${x} ${.26*y} ${.16*x} ${.78*y} 0 ${y}Z`
 if(type==='Scallop'){
 let n=14,step=Math.PI*2/n,pt=(i,k)=>[x*k*Math.sin(i*step),-y*k*Math.cos(i*step)].join(' ')
 return 'M'+pt(-.5,.9)+rep(n,i=>' Q'+pt(i,1.125)+' '+pt(i+.5,.9))+'Z'
 }
 let r=type==='Rounded'?Math.min(x,y)*.16:0
 return `M${-x+r} ${-y}H${x-r}Q${x} ${-y} ${x} ${-y+r}V${y-r}Q${x} ${y} ${x-r} ${y}H${-x+r}Q${-x} ${y} ${-x} ${y-r}V${-y+r}Q${-x} ${-y} ${-x+r} ${-y}Z`
}
const measure=document.createElement('canvas').getContext('2d')
const paperPatterns=['Plain','Gingham','Dots','Stripes','Hearts','Stars','Daisies']
function paperPrint(card,id,w,h){
 const type=card.pattern
 if(!type||type==='Plain')return ''
 const color=layerTint(card,'pattern',card.accent)
 const tile=Math.min(w,h)*(type==='Stripes'?.105:.18)
 let pattern
 if(type==='Gingham')pattern=path('M0 0H50V100H0Z',color)+path('M0 0H100V50H0Z',color)
 else if(type==='Stripes')pattern=path('M0 0H36V100H0Z',color)
 else{
  const mark=type==='Dots'?circle(0,0,8,color):group(0,0,.29,type==='Daisies'?flower(color):type==='Hearts'?heart(color):stickers.Star.draw(color),-12)
  pattern=group(25,25,1,mark)+group(75,75,1,mark)
 }
 const opacity=type==='Gingham'?.115:type==='Stripes'?.14:.22
 return `<defs><pattern id="${id}-print" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse" viewBox="0 0 100 100"><g fill-opacity="${opacity}" stroke-opacity="${opacity}">${pattern}</g></pattern></defs><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="url(#${id}-print)" pointer-events="none"/>`
}
function art(c,i,id='art'+i,embed=false,turned=false,assets=uploadedAssets){
 let w=c.w*10,h=c.h*10,b=Math.min(w,h),a=c.accent,p=c.paper,k=c.ink,round=['Oval','Scallop','Heart'].includes(c.shape),ratio=round?.78:1
 let serial=0,detailIndex=0
 const movable=(name,body,part=name)=>{
 if(c.removed?.includes(part))return ''
 const [x,y]=c.moves?.[name]||[0,0]
 return `<g data-move="${name}" data-part="${part}" transform="translate(${w*x/100} ${h*y/100})">${body}</g>`
 }
 const label=(str,x,y,size,width,font=c.font,color=k,name='title')=>{
 if(!str)return ''
 font=c.layerFonts?.[name]??font
 color=layerTint(c,name,color)
 measure.font='100px '+font
 let f=Math.min(size*c.size/100,width*100/(measure.measureText(str).width||1))
 return movable(name,`<text x="${x*w}" y="${y*h}" text-anchor="middle" dominant-baseline="central" font-family="${font}" font-size="${f}" fill="${color}">${esc(str)}</text>`)
 }
 let content=''
 const add=(x,y,s,item,r=0,name='item'+serial++,part=name)=>content+=movable(name,group(x*w,y*h,b*s/100*c.scale/100,item,r),part)
 const dec=(x,y,s,item,r)=>{
  if(!c.deco)return
  const key='detail'+detailIndex++
  const kind=c.detailKinds?.[key],tone=layerTint(c,key,a)
  const drawing=kind?stickers[kind].draw(blendAccent(stickers[kind].color,tone)):typeof item==='function'?item(tone):item
  // A full blossom needs more clearance than the narrow sparkle it replaces.
  if(kind){
   s=Math.min(s,.078)
   if(i===2&&!c.moves?.['item'+serial]){
    x=Math.sign(x)*(detailIndex<=2?.266:.362)
   }
  }
  add(x,y,s,drawing,r,undefined,key)
 }
 const thread=layerTint(c,'ball',c.knit||a)
 // Keep the single tag hole centred just inside the stitch line. The top
 // of a heart dips lower than a circular or scalloped edge at the centre.
 const punchRadius=Math.min(15,b*.035),radiusWithStroke=punchRadius+1
 const topAtCentre=-(h/2-b*.043)*(c.shape==='Heart'?.78:1)
 const holeY=i===2?topAtCentre+b*.017+radiusWithStroke:
  h*({Oval:-.355,Scallop:-.354,Heart:-.385}[c.shape]??-.407)
 if(c.holes)for(const x of i===2?[0]:[-.21,.21])content+=circle(x*w,holeY,punchRadius,'white',`data-punch="true" stroke="${tint(p,-.24)}" stroke-width="2"`)
 if(i===3){
  const bodyFont=Math.min(.2*b,.154*w,.182*h*100/c.size)
  if(c.ball)add(-.029,-.302,.151,yarnMark(id,thread),0,'ball')
  content+=label(c.title,0,-.063,bodyFont,w*.76)+label(c.sub,0,.153,b*.059,w*.67,'Fredoka',k,'sub')
  if(c.icon)add(0,.325,.146,layerMotif(c),0,'theme')
  dec(-.342,-.31,.09,flower('#fffaf2'));dec(.342,.30,.09,flower('#ffbf49'))
  dec(-.30,.245,.09,shine);dec(.30,-.245,.09,shine)
  dec(.24,-.314,.067,heart,14);dec(-.24,.318,.067,heart,-14)
 }else if(i===0){
 let dx=.357*ratio
 if(c.ball)add(-dx,-.015,Math.min(.44,.127*w/b)*ratio,yarnMark(id,c.logoColor||thread),0,'ball')
 if(c.icon)add(dx,0,.48*ratio,layerMotif(c),10,'theme')
 dec(-dx+.095,-.24,.105,flower('#fffaf2'));dec(dx-.086,.23,.085,flower('#ffbc47'))
 dec(dx+.047,-.255,.13,shine);dec(-dx-.055,.235,.12,shine)
 dec(-.245*ratio,-.135,.08,heart('#ed809b'),-15);dec(.249*ratio,-.14,.1,heart,11)
 dec(.18,-.32,.09,shine);dec(-.15,-.31,.065,heart,-12)
 content+=label(c.title,0,c.sub&&!c.removed?.includes('sub')?-.112:0,h*.42,w*.438*ratio)+label(c.sub,0,.267,h*.101,w*.5*ratio,'Fredoka',k,'sub')
 }else if(i===1){
 let center=(round?-.026:.05)+c.y/100
 if(c.person)add(c.x/100,center,.316*ratio,girl(c,id+'-maker'),0,'girl')
 if(c.ball&&(!c.person||c.pose>1))add(.30*ratio,center+.12*ratio,.133*ratio,yarn(thread,id),0,undefined,'ball')
 if(c.icon){add(-.339*ratio,.118*ratio,.124,layerMotif(c),-15,undefined,'theme');add(.31*ratio,-.264*ratio,.139,layerMotif(c,'theme2'),14,undefined,'theme2')}
 dec(-.315*ratio,-.215,.09,flower('#ffc453'));dec(-.24,-.3,.094,shine);dec(.37*ratio,.087,.105,shine)
 dec(-.108,-.284,.072,heart,-10);dec(.316,-.063,.073,heart,15)
 dec(-.345,.03,.076,shine);dec(.37,.254,.075,flower('#ffcc62'))
 let ty=c.ty/100, safe=c.shape==='Heart'?Math.max(.08,.7-Math.abs(ty)*1.7):round?.52:.9
 content+=label(c.title,c.tx/100,ty,h*.085,w*Math.min(safe,c.area/100),c.font)
 }else{
 let q=c.shape==='Heart'?.87:1
 if(c.icon){
  let y=-.278,s=.137
  if(c.holes){
   const top=holeY+radiusWithStroke+b*.035
   const bottom=-.132*h-b*(.012+.034*c.size/100)
   y=(top+bottom)/(2*h)
   s=Math.min(s,Math.max(.025,(bottom-top)/(b*1.08))*100/c.scale)
   // Leave a gap even if an older draft moved the centre motif upward.
   const [mx,my]=c.moves?.item0??[0,0], reach=b*s*c.scale/100*.54
   if(Math.abs(mx*w/100)<radiusWithStroke+reach)y=Math.max(y,(top+reach)/h-my/100)
  }
  add(0,y,s,layerMotif(c),0,undefined,'theme')
 }
 dec(-.238,-.155,.063,heart,-18);dec(.238,-.138,.063,heart,18)
 dec(.319,.05,.09,shine);dec(-.31,.07,.08,shine)
 content+=label(c.hello,0,-.132,b*.061,w*.38,'Fredoka',k,'hello')+label(c.title,0,-.002,b*.148,w*.585*q)+label(c.sub,0,.145,b*.061,w*.55*q,'Fredoka',k,'sub')
 if(c.ball){content+=movable('ball',group(0,h*.277,b/600,line('M-105 4 Q-76 -18 -51 0 T0 0 T52 0 T105 4',thread,4)));add(0,.267,.116,yarn(thread,id),0,'ball')}
 }
 content+=drawExtras(c,w,h,id==='art'+i,assets)+drawBoxes(c,w,h,id==='art'+i)
 const shape=outline(c.shape,w,h)
 const [vw,vh]=turned?[h,w]:[w,h]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${vw/10}mm" height="${vh/10}mm" stroke-linejoin="round" stroke-linecap="round">${embed?'<style>'+document.querySelector('#fonts').textContent+'</style>':''}<g transform="translate(${vw/2} ${vh/2})${turned?' rotate(90)':''}"><clipPath id="${id}"><path d="${shape}"/></clipPath>${path(shape,p,tint(p,-.1),1.7)}<g clip-path="url(#${id})">${paperPrint(c,id,w,h)}${c.border?path(outline(c.shape,w,h,b*.043),'none',layerTint(c,'border',a),b*.006,'stroke-dasharray="'+b*.018+' '+b*.017+'"'):''}${content}</g></g></svg>`
}
