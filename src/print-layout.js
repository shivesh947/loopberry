// All coordinates stay in millimetres. Each footprint includes one trailing
// gap, with the same allowance at the right and bottom edges of the sheet.
function planSheets(cards,jobs,W,H){
 const {margin:m,gap:g,qty,arrange,turns}=jobs
 const eps=1e-7, width=W-2*m+g, height=H-2*m+g
 const types=cards.map(({w,h},i)=>({i,w:w+g,h:h+g,turned:false})).filter(p=>qty[p.i])
 const count=qty.reduce((a,b)=>a+b,0)
 const fits=(p,r)=>p.w<=r.w+eps&&p.h<=r.h+eps
 const full={x:0,y:0,w:width,h:height}
 const turn=p=>({...p,w:p.h,h:p.w,turned:true})
 const upright=types.every(p=>fits(p,full))
 const large=types.find(p=>!fits(p,full)&&!(arrange&&turns&&fits(turn(p),full)))
 if(large)return {tooLarge:large.i,canTurn:fits(turn(large),full),pages:[],count}
 if(!count)return {pages:[],count}

 // Keep the original row layout available as a fallback and for comparison.
 function rows(){
  let pages=[[]],x=0,y=0,row=0
  for(const p of [...types].sort((a,b)=>b.h-a.h)){
   for(let k=0;k<qty[p.i];k++){
    if(x+p.w>width+eps){x=0;y+=row;row=0}
    if(y+p.h>height+eps){pages.push([]);x=y=row=0}
    pages.at(-1).push({...p,x,y})
    x+=p.w
    row=Math.max(row,p.h)
   }
  }
  return pages
 }
 let best=upright?rows():null
 const original=best?.length
 let bestScore=best?score(best):null
 function score(pages){
  const last=pages.at(-1)
  return [pages.length,pages.reduce((sum,page)=>sum+page.filter(p=>p.turned).length,0),
   Math.max(...last.map(p=>p.y+p.h)),Math.max(...last.map(p=>p.x+p.w))]
 }
 function better(a,b){
  if(!b)return true
  for(let j=0;j<a.length;j++)if(Math.abs(a[j]-b[j])>eps)return a[j]<b[j]
  return false
 }
 function consider(pages){
  const rank=score(pages)
  if(better(rank,bestScore)){best=pages;bestScore=rank}
 }
 // Free rectangles can overlap. Split every space touched by a new piece,
 // then remove spaces completely contained in another rectangle.
 function subtract(spaces,p){
  const right=p.x+p.w,bottom=p.y+p.h,next=[]
  for(const r of spaces){
   const x2=r.x+r.w,y2=r.y+r.h
   if(p.x>=x2-eps||p.y>=y2-eps||right<=r.x+eps||bottom<=r.y+eps){next.push(r);continue}
   if(p.x>r.x+eps)next.push({...r,w:p.x-r.x})
   if(p.y>r.y+eps)next.push({...r,h:p.y-r.y})
   if(right<x2-eps)next.push({...r,x:right,w:x2-right})
   if(bottom<y2-eps)next.push({...r,y:bottom,h:y2-bottom})
  }
  const inside=(a,b)=>a.x>=b.x-eps&&a.y>=b.y-eps&&a.x+a.w<=b.x+b.w+eps&&a.y+a.h<=b.y+b.h+eps
  return next.filter((a,i)=>!next.some((b,j)=>i!==j&&inside(a,b)&&(j<i||!inside(b,a))))
 }
 function orders(list){
  if(list.length<2)return [list]
  return list.flatMap(p=>orders(list.filter(q=>p!==q)).map(rest=>[p,...rest]))
 }
 function choices(p,rotate){return rotate&&p.w!==p.h?[p,turn(p)]:[p]}
 function pack(order,rotate,rule){
  const sheets=[]
  for(const p of order){
   const options=choices(p,rotate)
   for(let k=0;k<qty[p.i];k++){
    let pick,rank,sheet
    for(let j=0;j<=sheets.length;j++){
     if(j===sheets.length){
      if(best&&j>=best.length)return
      sheets.push({pieces:[],spaces:[full]})
     }
     sheet=sheets[j]
     for(const r of sheet.spaces)for(const q of options){
      if(!fits(q,r))continue
      const dx=r.w-q.w,dy=r.h-q.h
      const tight=Math.min(dx,dy),loose=Math.max(dx,dy)
      const value=rule===0?[r.y+q.h,r.x,tight]:rule===1?[tight,loose,r.y,r.x]:
       rule===2?[r.w*r.h,tight,r.y,r.x]:[r.x+q.w,r.y,tight]
      if(better(value,rank)){rank=value;pick={...q,x:r.x,y:r.y}}
     }
     if(pick)break
    }
    sheet.pieces.push(pick)
    sheet.spaces=subtract(sheet.spaces,pick)
   }
  }
  consider(sheets.map(s=>s.pieces))
 }
 if(arrange){
  const minimum=Math.ceil(types.reduce((sum,p)=>sum+p.w*p.h*qty[p.i],0)/(width*height)-eps)
  const sequences=orders(types)
  for(const rotate of [false,true]){
   if(!rotate&&!upright)continue
   if(rotate&&(!turns||best?.length===minimum))break
   for(const order of sequences)for(let rule=0;rule<4;rule++)pack(order,rotate,rule)
  }
  // Try mixed sequences and orientations for tricky small one-sheet orders.
  if(minimum===1&&best.length>1&&count<=14){
   let budget=6500
   const left=qty.slice(),placed=[]
   const options=types.flatMap(p=>choices(p,turns)).sort((a,b)=>b.w*b.h-a.w*a.h)
   function search(spaces){
    if(placed.length===count)return true
    if(--budget<0)return false
    if(types.some(p=>left[p.i]&&!spaces.some(r=>fits(p,r)||(turns&&fits(turn(p),r)))))return false
    const tried=new Set()
    for(const q of options)if(left[q.i])for(const r of spaces){
     if(!fits(q,r))continue
     const key=[q.i,q.turned,r.x,r.y].join(',')
     if(tried.has(key))continue
     tried.add(key)
     const item={...q,x:r.x,y:r.y}
     placed.push(item);left[q.i]--
     if(search(subtract(spaces,item)))return true
     placed.pop();left[q.i]++
     if(budget<=0)return false
    }
    return false
   }
   if(search([full]))consider([placed])
  }
 }
 let n=0
 const pages=best.map(page=>page.map(({i,x,y,turned})=>({i,x:x+m,y:y+m,turned,n:n++})))
 return {pages,count,saved:original?original-pages.length:0,turned:bestScore[1]}
}
