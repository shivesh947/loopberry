// Flat SVG illustrations use the same 100-unit canvas as the flower and heart motifs.
const charmGroups=(()=>{
 const ink='#52313b',honey='#ffcd55',toast='#99552b',sky='#91d9f3',cream='#fff6df',rose='#ee597d',mint='#8cce91'
 const edge=(d,f,s=ink,w=3.2)=>path(d,f,s,w)
 const ring=(x,y,r,f,s=ink,w=3)=>circle(x,y,r,f,'stroke="'+s+'" stroke-width="'+w+'"')
 const oval=(x,y,rx,ry,f,s='none',w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const pair=part=>part+'<g transform="scale(-1 1)">'+part+'</g>'
 const eyes=(x=16)=>pair(oval(x,0,4,5.1,ink)+circle(x-1,-1.8,1.38,'white')+oval(x+5,7,5.8,3.4,'#ff91a0'))
 const face=(x,y,s=1,span=16)=>group(x,y,s,eyes(span)+line('M-5 3Q0 11 5 3',ink,3.1))
 const glint=d=>line(d,'#fff9ee',4)
 const spot=(x,y)=>circle(x,y,2.7,'#fff7d3')
 const leafTip=edge('M0 0Q6 -27 36 -19Q30 4 0 0Z',mint,'#467a56',2.7)+line('M1 0L21 -12','#467a56',2.4)
 function cherries(c){
  const cherry=f=>ring(0,0,23,f,'#a03553')+glint('M-16 -7Q-14 -13 -8 -15')+face(0,1,.69,14)
  return line('M-25 18Q-1 -4 4 -40Q30 -14 25 12','#497b4a',5)+group(4,-35,1.08,leafTip,184)+
   group(-24,20,1,cherry('#fc5477'),-9)+group(24,12,1,cherry('#ec4663'),8)+group(7,-33,.19,flower(tint(c,.2),false,5))
 }
 function strawberry(){
  return edge('M0 48C-21 48 -53 -6 -34 -24C-22 -37 20 -37 34 -24C54 -5 21 48 0 48Z','#ff6579','#a72e4a')+
   path('M-34 -5Q-29 28 0 45Q-22 46 -37 3Z','#e63f61')+
   edge('M-2 -29Q-9 -45 -29 -40L-19 -32Q-31 -33 -39 -22Q-26 -17 -13 -23Q-11 -16 -2 -12Q7 -14 11 -23Q25 -17 36 -23Q29 -33 17 -33L26 -43Q13 -44 5 -35L4 -47H-4Z',mint,'#41784e',2.8)+
   glint('M-32 -8L-29 -12')+line('M-17 -7l1 3M16 -9l1 3M0 -3v3M-12 24l1 3M11 24l-1 3M0 34v2M-28 12l1 2M28 10l-1 2','#ffe69a',3.8)+face(0,6,.89,17)
 }
 function donut(c){
  const ringPath='M0 -44A46 46 0 1 1 -.1 -44ZM0 -11A13 13 0 1 0 .1 -11Z'
  return path(ringPath,'#eea650',toast,3.5,'fill-rule="evenodd"')+
   path('M-43 2C-44 -23 -30 -44 -3 -45C26 -46 43 -26 43 -4C43 8 33 4 32 15C31 23 23 32 13 29C4 27 4 41 -9 35C-18 31 -16 23 -28 25Q-42 25 -43 2ZM0 -15A14 14 0 1 0 .1 -15Z',tint(c,.21),tint(c,-.31),3,'fill-rule="evenodd"')+
   glint('M-32 -18L-25 -23M16 -29l7 4M-27 11l4 4M22 16l4 -6')+
   line('M-10 -34l6 4M30 -9l-4 6M-31 -5l6 -3M5 22l7 -2','#ffe271',5)+line('M5 -26l3 -6M-18 -19l5 -4M-13 21l5 4M31 2l6 -2','#4fabac',4.5)
 }
 function iceCream(c){
  return edge('M-26 0L-4 47Q0 52 4 47L26 0Z','#f4b75e',toast)+
   line('M-11 30L13 6M-16 19L-2 5M-9 8L10 27M-17 14L5 37M8 4L16 13','#be7134',2.5)+
   edge('M-33 -6C-36 -48 32 -54 34 -8C50 7 31 17 21 9C14 4 19 20 9 20C0 20 5 6 -4 10Q-13 17 -19 9C-35 22 -49 3 -33 -6Z',tint(c,.37),tint(c,-.37))+
   face(0,-9,.97,15)+line('M-20 -24l6 -3M14 -26l5 4',cream,4.5)+line('M4 -41Q0 -48 10 -51','#497f55',3)+ring(0,-40,8.6,rose,'#9d3957',2)+spot(-3,-43)
 }
 function coffee(c){
  return line('M-22 -30q-7 -6 0 -13 M-6 -30q-8 -6 0 -18 M10 -30q-7 -6 0 -13',toast,4)+
   oval(-3,37,45,8,tint(c,.66),ink,2.5)+ring(29,5,19,tint(c,.2))+ring(29,5,10,'#fff5ee',ink,2.4)+
   edge('M-42 -11Q-43 36 -15 37H4Q30 35 29 -11Z',tint(c,.46))+
   oval(-6,-11,35.4,11,cream,ink,3)+oval(-6,-10,29,7.8,'#8f5438')+
   edge('M-6 -4C-38 -14 -14 -17 -6 -12C2 -17 26 -14 -6 -4Z',cream,'none',0)+face(-6,13,.92,15)+glint('M-33 4L-31 12')
 }
 function croissant(){
  return pair(edge('M-29 -18C-52 -10 -51 18 -43 33Q-38 41 -34 27Q-29 12 -13 7Z','#e68e3b',toast)+
   edge('M-10 -34Q-39 -32 -45 -8Q-25 1 -26 17Q-15 20 -9 11Z','#ffc564',toast)+line('M-33 -15l8 -7','#fff0b1',4))+
   edge('M-23 -28Q-29 -42 0 -43Q29 -42 23 -28L14 10Q0 19 -14 10Z','#ffca6d',toast)+
   line('M-14 -33Q-6 -37 4 -36','#fff2bb',4)+face(0,-10,.78,13)
 }
 function mango(){
  return group(1,6,.96,edge('M-1 -39Q34 -49 42 -11C52 25 8 51 -35 41Q-51 37 -40 23C-19 7 -32 -18 -1 -39Z','#ffbb39','#c7732a')+
   path('M-39 35Q22 34 37 -16Q51 31 -16 39Z','#f68b31')+glint('M-14 -8Q-10 -20 0 -26')+face(10,0,.88,14),-5)+
   group(7,-32,.95,leafTip,185)+line('M7 -31L0 -46','#487743',4)
 }
 function watermelon(){
  return edge('M0 -40L49 16Q0 73 -49 16Z','#7acb81','#387653')+path('M0 -39L43 11Q0 58 -43 11Z','#fff3bd')+
   path('M0 -39L39 6Q0 48 -39 6Z','#ff7180')+
   line('M-6 -17l-2 4M7 -16l2 4M0 1v3M-26 6l-2 3M26 6l2 3',ink,3.9)+face(0,11,.77,15)
 }
 function capybara(c){
  const fur='#dca06b'
  return pair(ring(30,-17,9,fur)+circle(30,-17,5,'#955a42'))+
   edge('M-36 0C-36 -37 36 -37 36 0L41 20Q44 44 0 44Q-44 44 -41 20Z',fur)+
   oval(0,21,25,17,'#b7774c')+line('M-27 4q5 4 11 0M16 4q5 4 11 0M-8 16l3 2M8 16l-3 2M0 20v5m-6 1q4 3 6 -1q3 4 7 1',ink,3.4)+
   pair(oval(30,12,5.2,3.7,'#ff9a96'))+
   group(-2,-26,.92,edge('M-26 0Q-26 -25 -10 -22L15 -22Q25 -22 26 0Z',honey,toast)+
    path('M-24 -11H24V0H-24Z',c)+oval(0,1,43,7,honey,toast,3)+group(21,-7,.215,daisy(cream)),-6)
 }
 function cat(c){
  return edge('M-39 -17Q-44 -52 -29 -44L-11 -32Q0 -35 11 -32L29 -44Q44 -52 39 -17C60 28 30 44 0 44C-30 44 -60 28 -39 -17Z','#ffd59a')+
   pair(path('M20 -27L33 -37L32 -18Z','#fa928f'))+line('M-11 -29l3 8M11 -29l-3 8M0 -30v12','#de8e46',5)+
   oval(0,19,29,20,cream)+eyes(16)+edge('M-4 6Q0 4 4 6L0 10Z',ink,ink,2)+line('M0 10v3Q-4 20 -10 13M0 13Q4 20 10 13',ink,2.6)+
   pair(line('M32 7l16 -4M33 14l15 5',ink,2.8))+group(0,32,.16,heart(c))
 }
 function duck(){
  return edge('M-33 -11C-66 62 66 62 33 -11Z','#ffdc66')+
   pair(ring(23,-35.5,13,mint,'#426747')+circle(23,-35.5,8,'white')+circle(23,-35.5,4.6,ink))+
   edge('M-41 -5Q-37 -27 0 -31Q37 -27 41 -5Q38 9 30 -2Q0 -19 -30 -2Q-38 9 -41 -5Z',mint,'#426747')+
   line('M-9 -22Q0 -15 9 -22',ink,3)+group(0,10,1,eyes(16))+
   edge('M-14 22Q0 10 14 22Q15 30 0 29Q-15 30 -14 22Z','#ff9646','#b35c2b',2.5)
 }
 function bunny(c){
  return plush(tint(c,.84),true)+group(-29,-8,.205,heart(c),-20)
 }
 function frog(c){
  const green='#92da90',dark='#39674c'
  return edge('M-41 -5C-54 20 -35 39 0 39C35 39 54 20 41 -5Q39 -20 0 -21Q-39 -20 -41 -5Z',green,dark)+
   pair(ring(24,-18,19,green,dark)+path('M7 -12H41V1H7Z',green)+circle(24,-17,12,'#fffdf3')+circle(23,-16,6.7,ink)+circle(21,-19,2,'white')+oval(29,7,7,4.6,'#ff98a2'))+
   oval(0,23,28,12,'#e1f3ad')+line('M-10 3Q0 16 10 3',ink,3.4)+group(-2,-29,.24,flower(c,false,5))
 }
 function bee(){
  return line('M-9 -14Q-13 -34 -25 -42M9 -14Q13 -34 25 -42',ink,3.4)+pair(circle(25,-42,5,ink)+
   edge('M18 -1C30 -43 59 -35 48 -9Q44 -1 30 6C58 2 51 35 23 23Z','#dcf8ff','#649cb6'))+
   edge('M-8 35L0 48L8 35Z',ink)+oval(0,7,32,34,honey,ink,3.4)+
   path('M-30 12Q0 24 30 12L28 22Q0 35 -28 22ZM-21 31Q0 40 21 31Q0 49 -21 31Z',ink)+face(0,-5,.88,14)+glint('M-17 -15L-12 -18')
 }
 function fox(){
  return edge('M-39 -9L-44 -44Q-42 -49 -35 -44L-12 -31Q0 -34 12 -31L35 -44Q42 -49 44 -44L39 -9L48 9Q38 36 0 44Q-38 36 -48 9Z','#f2914c','#8a4736')+
   pair(path('M21 -26L37 -36L34 -14Z','#723c38'))+
   path('M-46 9Q-17 6 0 22Q17 6 46 9Q36 35 0 42Q-36 35 -46 9Z',cream)+
   eyes(18)+edge('M-7 15Q-2 12 7 15Q7 20 0 22Q-7 20 -7 15Z',ink)+line('M0 20v5Q-4 30 -9 26M0 25Q4 30 9 26',ink,2.5)+glint('M-6 -22l4 6M5 -22l-2 5')
 }
 function jellyfish(c){
  const tentacles=rep(5,i=>group((i-2)*15,3,1,line('M0 0q8 12 0 20t0 '+(14+(i%2)*7),tint(c,-.24),8)+line('M0 0q8 12 0 20t0 '+(14+(i%2)*7),tint(c,.38),4)))
  return tentacles+edge('M-43 -2C-45 -60 45 -60 43 -2Q43 18 26 8Q16 21 5 10Q-6 20 -16 9Q-26 18 -34 9Q-44 10 -43 -2Z',tint(c,.36),tint(c,-.32))+
   face(0,-10,1,17)+glint('M-31 -19Q-28 -29 -17 -32')+spot(-9,-35)+group(24,-24,.36,shine)
 }
 function octopus(c){
  return edge('M-31 1C-55 -61 55 -61 31 1Q37 13 43 5Q57 3 48 19Q43 25 32 22Q41 39 26 38Q18 38 15 28Q9 51 0 36Q-9 51 -15 28Q-18 38 -26 38Q-41 39 -32 22Q-43 25 -48 19Q-57 3 -43 5Q-37 13 -31 1Z',tint(c,.18),tint(c,-.35))+
   group(0,-6,1,eyes(16))+ring(0,2,7,tint(c,.58),tint(c,-.35),2.3)+circle(0,2,3,ink)+glint('M-23 -22L-14 -29')+pair(spot(24,28)+spot(40,16))
 }
 function pufferfish(){
  const spines=rep(12,i=>group(0,0,1,edge('M-8 -31L0 -47L8 -31Z','#f6a03e',toast,2.6),30*i+15))
  return spines+ring(0,0,37,honey,toast)+path('M-35 6Q0 19 35 6C29 45 -30 45 -35 6Z',cream)+
   pair(edge('M32 4C53 -8 55 13 40 15L32 13Z','#ff9f44',toast,2.6))+group(0,-4,1,eyes(16))+
   ring(0,5,6.9,'#fe9669',toast,2.4)+circle(0,5,2.6,ink)+pair(circle(13,-22,3,'#d58b2f'))+circle(0,-17,3.8,'#ef9642')
 }
 function clownfish(){
  const coral='#ff8841'
  return edge('M-17 -15Q-10 -45 14 -30L23 -14Z',coral)+
   edge('M22 -3Q56 -42 47 -2Q56 39 22 5Z',coral)+
   edge('M-48 2C-46 -31 -1 -37 31 -7L31 8C2 37 -45 33 -48 2Z',coral)+
   edge('M-20 -25Q-5 -2 -19 25L-6 25Q7 0 -6 -24Z',cream,ink,2.9)+edge('M12 -19Q22 0 12 21L22 15Q30 3 22 -14Z',cream,ink,2.5)+
   edge('M4 -2Q22 4 10 15Q-7 18 -6 6Z','#ffb14a',ink,2)+circle(-32,-4,5.4,ink)+circle(-33,-6,1.7,'white')+oval(-29,5,5,3,'#ffabb2')+line('M-46 4Q-43 10 -38 5',ink,2)
 }
 function mushroom(){
  return edge('M-19 -4Q-42 45 0 44Q42 45 19 -4Z',cream,'#88503e')+
   edge('M-46 -9Q-37 -46 0 -46Q37 -46 46 -9Q52 7 28 5H-28Q-52 7 -46 -9Z','#fc675b','#aa4040')+
   circle(-9,-29,10,cream)+circle(20,-16,8,cream)+circle(-31,-10,6,cream)+spot(10,-35)+spot(-5,-9)+face(0,21,.87,13)
 }
 function dragon(c){
  const fill=tint(c,.23),edgeColor=tint(c,-.43)
  return pair(edge('M11 -24Q14 -46 30 -48Q25 -35 31 -21Z',honey,toast,2.7)+edge('M27 -10Q55 -35 50 -11L45 -9L48 -2L31 10Z',fill,edgeColor,3))+
   edge('M-35 0Q-36 -31 0 -31Q36 -31 35 0C54 46 -54 46 -35 0Z',fill,edgeColor)+
   edge('M-10 -23Q-5 -42 0 -44Q8 -36 10 -23L0 -16Z',honey,toast,2.3)+
   oval(0,20,27,14,tint(c,.8),edgeColor,2.4)+group(0,-1,1,eyes(19))+
   pair(oval(8,15,2.1,2.9,ink))+line('M-6 23Q0 30 6 23',ink,2.7)+pair(edge('M10 26l3 14l6 -16Z',cream,edgeColor,1.8))
 }
 function bow(c){
  const d=tint(c,-.36),p=tint(c,.43)
  return pair(edge('M3 -11Q22 12 39 31L22 27L15 43Q4 17 1 -6Z',c,d)+
   edge('M3 -17Q47 -58 47 -21Q55 24 8 -3Z',tint(c,.15),d)+
   path('M9 -10Q24 -19 39 -10Q33 -5 9 -6Z',tint(c,-.16))+line('M22 -23Q30 -30 38 -29M11 6L18 18',p,4))+
   edge('M-11 -17Q0 -23 11 -17L10 -2Q0 2 -10 -2Z',c,d,2.6)+glint('M-5 -14L-6 -9')
 }
 function silk(c){
  const s='M0 -15C15 -44 50 -44 44 -27C37 -4 9 -10 0 -15C29 3 3 23 36 40'
  return pair(line(s,tint(c,-.37),9)+line(s,tint(c,.18),4.8))+
   ring(0,-14,7.6,tint(c,.32),tint(c,-.3),3)+spot(-1,-16)
 }
 function monogram(c,card){
  return path(outline('Scallop',94,94),tint(c,.62),tint(c,-.24),3)+
   circle(0,0,36,'#fffcf4','stroke="'+c+'" stroke-width="3" stroke-dasharray="4 5"')+
   '<text text-anchor="middle" y="20" font-family="Fredoka" font-size="56" fill="'+tint(c,-.37)+'">'+esc(card.initial||'')+'</text>'+
   group(0,-35,.36,bow(c))
 }
 function lace(c){
  return group(0,1,.95,path(heartOutline,tint(c,.73),tint(c,-.24),3)+group(0,0,.83,heart(c))+
   group(0,0,.69,path(heartOutline,'none','#fff5ef',3.5,'stroke-dasharray="2 6"'))+group(0,-1,.34,heart(tint(c,.72))))+
   group(0,-26,.39,bow(tint(c,.23)))
 }
 function earbuds(c){
  const rim=tint(c,-.38)
  return line('M31 -3Q51 -16 48 1Q45 11 35 9','#cf8940',5)+
   edge('M-39 0V-13Q-39 -40 -19 -40H19Q39 -40 39 -13V0Z',tint(c,.45),rim)+
   pair(edge('M7 5V-18Q7 -32 23 -28Q33 -26 29 -16Q27 -11 19 -11V5Z','#fffdfa',ink,2.6)+oval(23,-21,2.5,4,ink))+
   edge('M-41 -1H41V20Q41 41 20 41H-20Q-41 41 -41 20Z',c,rim)+
   line('M-30 6H30',tint(c,.6),3)+group(0,23,.28,heart(cream))+group(0,-32,.34,bow(c))
 }
 function purse(c){
  const rim=tint(c,-.39)
  return edge('M-26 -22C-30 -8 -48 3 -44 24Q-41 44 0 42Q41 44 44 24C48 3 30 -8 26 -22Z',tint(c,.28),rim)+
   line('M-33 -9Q-31 -29 -14 -29H14Q31 -29 33 -9',toast,10)+line('M-33 -9Q-31 -29 -14 -29H14Q31 -29 33 -9',honey,5)+
   pair(ring(7.8,-37,7.4,honey,toast,2.7)+spot(6,-39))+group(0,9,.42,daisy('#fff9ec'))+
   path('M-34 22Q-30 34 0 34Q30 34 34 22','none',rim,2,'stroke-dasharray="4 5"')
 }
 function nazar(){
  return ring(0,-40,8,'none','#d8972c',5)+ring(0,4,41,'#2347a8','#14285f',3.6)+circle(0,4,30,'#fffbed')+
   circle(0,4,21,'#6ed6f3')+circle(0,4,11.8,'#18234f')+circle(-4,0,3.7,'white')+
   line('M-33 -5Q-30 -17 -20 -24','#7b9ee7',4)
 }
 function mirror(c){
  return group(3,-6,.96,edge('M-6 11H6L9 48Q0 62 -9 48Z',tint(c,.29),tint(c,-.4))+
   oval(0,-12,33,36,c,tint(c,-.4),3.2)+oval(0,-12,25,28,'#c6ebfc','#4f83ad',2.4)+
   glint('M-16 -10L-2 -27M-11 1L10 -25')+group(18,-9,.6,shine)+group(-4,23,.43,bow(tint(c,.34))),24)
 }
 function gift(c){
  const dark=tint(c,-.34)
  return edge('M-35 -10H35V39H-35Z',tint(c,.34),dark)+edge('M-41 -19H41V-1H-41Z',tint(c,.17),dark)+
   edge('M-8 -19H8V39H-8Z',honey,toast,2.2)+group(0,-20,.65,bow('#ffc650'))+
   group(-21,17,.18,heart('#fff8ed'))+group(21,17,.18,heart('#fff8ed'))
 }
 function lamp(c){
  return edge('M-2 4Q-27 -11 -2 -44Q27 -14 5 4Z',honey,'#db6e23')+
   path('M-2 4Q-13 -8 -1 -24Q11 -10 1 4Z','#fff9bc')+
   edge('M-45 0H45Q35 42 0 42Q-35 42 -45 0Z',c,tint(c,-.35))+
   line('M-40 6Q-32 22 -20 6Q-10 22 0 6Q10 22 20 6Q32 22 40 6',honey,4)+
   group(0,28,.18,flower('#fff8d2',false,5))+pair(circle(20,24,3.5,honey)+group(30,-19,.55,shine)+group(18,-36,.26,shine))
 }
 function pumpkin(){
  return edge('M-5 -25Q-14 -41 -4 -46L9 -45Q1 -37 5 -25Z','#6aa769','#41633b')+group(4,-26,.82,leafTip,6)+
   pair(oval(19,7,26,33,'#ff8b34','#a64a29',3))+oval(0,7,23,36,'#ffae3c','#c35a24',2.8)+
   pair(path('M10 6L19 -8L28 7Z',ink))+path('M-22 13L-9 17L-8 22L0 23L0 17L22 13Q1 46 -22 13Z',ink)
 }
 function tree(){
  const dark='#236e54'
  return edge('M-8 18H8V46H-8Z','#ce8144',toast)+edge('M0 -42L29 -9H20L38 10H27L45 32Q0 39 -45 32L-27 10H-38L-20 -9H-29Z','#51b884',dark)+
   line('M-21 -10Q-12 -6 17 -19M-25 10Q4 13 25 0M-33 30Q-6 33 29 17','#fff0c7',4)+
   group(0,-37,.29,stickers.Star.draw(honey))+circle(-9,-6,5,rose)+circle(14,6,5,honey)+circle(-16,18,5,rose)+circle(5,27,5,'#8decff')
 }
 function mitten(c){
  return group(0,0,.96,edge('M-26 23Q-55 -16 -38 -18Q-32 -20 -24 -10L-22 -23C-18 -59 33 -56 34 -20L30 28Z',c,tint(c,-.4))+
   rep(6,i=>group(5,-8,1,line('M0 0V-18M-5 -13L0 -9L5 -13',cream,3.3),60*i))+
   edge('M-26 23H30Q39 24 34 43H-29Q-33 24 -26 23Z',cream,tint(c,-.4),3)+
   rep(6,i=>line('M'+(-21+10*i)+' 28v10',tint(c,.46),3)),18)
 }
 function letter(c){
  const dark=tint(c,-.35)
  return group(0,3,.95,edge('M-44 -12L0 -45L44 -12V34H-44Z',tint(c,.45),dark)+
   edge('M-38 12V-24H38V12Z',cream,dark,2.7)+
   edge('M-44 -12L0 11L44 -12V34H-44Z',tint(c,.22),dark)+line('M-43 32L-12 6M43 32L12 6',dark,2.8)+group(0,5,.47,heart('#e74671')),-7)
 }
 return [
  {name:'Café',key:'cafeStyle',label:'Kawaii food & café',first:'Cherries',draw:{
   Cherries:cherries,Strawberry:strawberry,Donut:donut,'Ice cream':iceCream,Coffee:coffee,Croissant:croissant,Mango:mango,Watermelon:watermelon}},
  {name:'Animals',key:'animalStyle',label:'Pocket animals & critters',first:'Capybara',draw:{
   Capybara:capybara,'Round cat':cat,'Frog hat duck':duck,Bunny:bunny,Frog:frog,Bee:bee,Fox:fox}},
  {name:'Ocean',key:'oceanStyle',label:'Ocean & fantasy',first:'Jellyfish',draw:{
   Jellyfish:jellyfish,Octopus:octopus,Pufferfish:pufferfish,Clownfish:clownfish,Mushroom:mushroom,Dragon:dragon}},
  {name:'Coquette',key:'bowStyle',label:'Coquette & personalized',first:'Thick bow',draw:{
   'Thick bow':bow,'Thin bow':silk,Initial:monogram,'Lace heart':lace,'Earbud case':earbuds,'Coin purse':purse}},
  {name:'Gifts',key:'giftStyle',label:'Symbolic & gifting',first:'Nazar',draw:{
   Nazar:nazar,'Mini mirror':mirror,Present:gift,Diwali:lamp,Halloween:pumpkin,Christmas:tree,'Winter mitten':mitten,Valentine:letter}}
 ]
})()

