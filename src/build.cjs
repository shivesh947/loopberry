// Regenerate the single-page website using only the assets in this folder.
const fs=require('node:fs')
const path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const icons=JSON.parse(read('assets/icons.json'))
const licenses=read('assets/THIRD-PARTY-LICENSES.txt')
const faces=[["Nunito","wght"],["Pacifico",400],["Fredoka",500],["Caveat",700],["Lobster",700]]
let fonts=''
for(const [family,weight] of faces){
 const data=fs.readFileSync(path.join(__dirname,'assets',family+'.woff2')).toString('base64')
 fonts+='@font-face{font-family:'+family+';src:url(data:font/woff2;base64,'+data+') format("woff2");font-weight:'+(weight==='wght'?'200 1000':'normal')+';}'
}
let html=read('page.html.in').replace('/*home-css*/',()=>read('home.css')+'\n'+read('envelope.css')).replace('/*fonts*/',()=>fonts).replace('/*icons*/',()=>JSON.stringify(icons)).replace('/*art*/',()=>read('art.js').replace('/*charms*/',()=>read('charms.js'))).replace('/*editor*/',()=>read('messages.js')+'\n'+read('text-boxes.js')+'\n'+read('uploads.js')+'\n'+read('extras.js')+'\n'+read('locks.js')+'\n'+read('envelope.js')+'\n'+read('designs.js')+'\n'+read('print-layout.js')+'\n'+read('home.js')+'\n'+read('editor.js')).replace('<!--license-->',()=>'<!--'+licenses.replaceAll('--','- -')+'-->')
fs.writeFileSync(path.join(__dirname,'..','index.html'),html)

