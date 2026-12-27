const backMessages=[
 'Made With Love',
 'Handmade, Heartmade',
 'Love In Every Stitch',
 'Made Just For You',
 'Little Things, Big Love',
 'Crafted With Care',
 'Handmade With Heart',
 'Stitched With Love',
 'Made With Happiness',
 'A Little Handmade',
 'Wrapped With Love',
 'Created With Care'
]
const thankYouMessages=[
 ['Hello, sunshine!', 'Thank you!', 'You made my day.'],
 ['Hey, lovely!', 'Thank you!', 'Made with love for you.'],
 ['Sending smiles!', 'So grateful!', 'Hope you love it.'],
 ['Hello, sweetie!', 'Thank you!', 'You are wonderful.'],
 ['A little hello!', 'Thank you!', 'You made me smile.'],
 ['Hey, beautiful!', 'Much appreciated!', 'Sending love your way.'],
 ['Hello, friend!', 'Thank you!', 'You are the sweetest.'],
 ['A happy hello!', 'Thank you!', 'Enjoy your little surprise.'],
 ['With love!', 'So thankful!', 'You made this special.'],
 ['Hey, sunshine!', 'Big thanks!', 'Stay happy and lovely.'],
 ['Hello, lovely soul!', 'Thank you!', 'Keep spreading happiness.'],
 ['A warm hello!', 'Thanks a bunch!', 'Made just for you.'],
 ['Sending hugs!', 'Thank you!', 'You deserve all the love.'],
 ['Hello, happy heart!', 'So grateful!', 'Keep smiling always.'],
 ['A little happiness!', 'Thank you!', 'Hope it brightens your day.'],
 ['Hey, sweet friend!', 'Thank you!', 'You make life brighter.'],
 ['Hello, darling!', 'Many thanks!', 'Wrapped with love for you.'],
 ['A sprinkle of joy!', 'Thank you!', 'Wishing you endless smiles.'],
 ['Hello, lovely!', 'Forever grateful!', 'Your support means everything.'],
 ['Lots of love!', 'Thank you!', 'From our hands to your heart.']
]
const messageFields=[[],['title'],['hello','title','sub']]
const suggestions=[[],backMessages.map(title=>[title]),thankYouMessages]
function selectedMessage(){
 const card=c()
 return suggestions[active].findIndex(lines=>messageFields[active].every((key,i)=>
  card[key]===lines[i]&&!card.removed?.includes(key)))
}
function messagePanel(){
 const fields=active===1?txt('title','Message',35):
  txt('hello','Greeting',24)+txt('title','Headline',24)+txt('sub','Message',55)
 const button='<button id="text-suggestions" aria-expanded="false" aria-controls="message-choices">'+
  icons.sparkles+'Text suggestions <small>'+suggestions[active].length+'</small>'+icons['chevron-down']+'</button>'
 return detail(active===1?'Back card message':'Thank-you text',button+
  '<div id="message-choices" hidden role="group" aria-label="Text suggestions"></div>'+fields,true)
}
function toggleSuggestions(open){
 const button=$('#text-suggestions'),list=$('#message-choices')
 button.setAttribute('aria-expanded',String(open))
 list.hidden=!open
 if(!open){list.replaceChildren();return}
 const current=selectedMessage()
 list.innerHTML=suggestions[active].map((lines,i)=>{
  const preview=lines.map((s,n)=>messageFields[active][n]==='title'?'<strong>'+esc(s)+'</strong>':'<span>'+esc(s)+'</span>').join('')
  return '<button data-message="'+i+'" aria-pressed="'+(i===current)+'"><span>'+preview+'</span>'+icons.check+'</button>'
 }).join('')
 const chosen=list.children[current]
 list.scrollTop=chosen?Math.max(0,chosen.offsetTop-(list.clientHeight-chosen.offsetHeight)/2):0
 // Make the choices reachable even when the text panel opens near the bottom.
 const panel=$('#form'),top=button.getBoundingClientRect().top-panel.getBoundingClientRect().top
 const bottom=list.getBoundingClientRect().bottom-panel.getBoundingClientRect().bottom
 if(bottom>0)panel.scrollTop+=Math.min(Math.max(top-5,0),bottom+5)
}
function useSuggestion(i){
 const card=c(),fields=messageFields[active],lines=suggestions[active][i]
 if(!lines)return
 if(i!==selectedMessage()){
  record()
  fields.forEach((key,n)=>card[key]=lines[n])
  if(card.removed)card.removed=card.removed.filter(key=>!fields.includes(key))
  render()
 }else toggleSuggestions(false)
 $('#text-suggestions').focus({preventScroll:true})
}
function bindMessages(){
 const form=$('#form')
 form.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(button?.id==='text-suggestions')toggleSuggestions($('#message-choices').hidden)
  else if(button?.dataset.message!==undefined)useSuggestion(+button.dataset.message)
 })
 document.addEventListener('click',event=>{
  if($('#message-choices:not([hidden])')&&!event.target.closest('#text-suggestions,#message-choices'))toggleSuggestions(false)
 })
 form.addEventListener('keydown',event=>{
  const list=$('#message-choices')
  if(!list||!event.target.closest('#text-suggestions,#message-choices'))return
  if(event.key==='Escape'&&!list.hidden){
   event.preventDefault()
   toggleSuggestions(false)
   $('#text-suggestions').focus()
  }else if(['ArrowUp','ArrowDown','Home','End'].includes(event.key)){
   event.preventDefault()
   if(list.hidden)toggleSuggestions(true)
   const from=event.target.closest('[data-message]')?.dataset.message
   let n=from===undefined?Math.max(0,selectedMessage()):+from+(event.key==='ArrowUp'?-1:1)
   if(event.key==='Home')n=0
   if(event.key==='End')n=list.children.length-1
   list.children[(n+list.children.length)%list.children.length].focus()
  }
 })
}
