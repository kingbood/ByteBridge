// A shoulder-cropped figure in layered depth. Each sample stores the
// anatomical group driving it, so the package follows the carrying arm.
export function night(){
 const canvas=document.createElement('canvas'),s=1
 canvas.width=1080;canvas.height=960
 const g=canvas.getContext('2d',{willReadFrequently:true})
 g.translate(-65,8)
 g.lineCap='round';g.lineJoin='round'
 let group=0
 const edge='#ffc67f',light='#9db9dd',seam='#c39262'
 function path(d,fill,color=edge,w=4){
  const p=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(color){g.strokeStyle=color;g.lineWidth=w;g.stroke(p)}
 }
 function grad(x,y,X,Y,...colors){
  const t=g.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>t.addColorStop(i/(colors.length-1),c))
  return t
 }
 const layers=[]
 function flush(id,z){
  const img=g.getImageData(0,0,1080,960)
  layers.push([img.data,id,z])
  g.clearRect(65,-8,1080,960)
 }
 // Swinging arm, forearm and relaxed hand.
 path('M264 28L365 55Q333 204 305 260C272 340 226 452 209 513Q200 564 209 597L195 683Q180 699 173 673L174 625L160 652L167 698L187 715Q190 728 177 723L161 716Q172 742 157 730L123 694L110 627Q107 602 124 586L147 546Q169 454 197 327L240 225Z',grad(192,370,281,405,'#ffb25d','#cd7641','#75402c','#aa653a'))
 path('M118 633L135 685L163 714M130 624L145 675L178 703M227 226Q253 252 298 252',null,'#f5a569',3)
 flush(1,0)
 const denim=grad(268,550,800,540,'#de9350','#547398','#263553','#1d2f47','#3e5478','#6381ad')
 path('M390 295Q302 392 268 516Q244 599 309 821L306 946H549L564 793L580 675L605 547L542 308Z',denim,light)
 path('M268 582Q343 533 498 575M284 645Q367 594 530 637M317 822Q395 767 537 803M316 837Q420 776 518 818',null,'#7c93aa',3)
 flush(2,7)
 path('M520 330L722 321Q819 435 800 610L715 882L715 946H541Q551 836 562 783L523 563Z',denim,light)
 path('M547 565Q712 582 778 564M552 861Q647 874 721 831M551 880Q631 895 716 868',null,'#8293ac',3)
 flush(3,8)
 path('M395 294Q262 405 264 564Q331 531 531 583Q603 561 799 599Q820 454 703 304Z',denim,null)
 path('M395 296Q352 343 343 372Q420 334 524 378L699 358L692 287Z',grad(344,328,701,330,'#986444','#30405a','#273753'),seam,4)
 path('M529 303Q508 420 535 554M519 369L510 495L524 546M349 365L518 386L675 358M319 396Q390 361 476 382L421 482L282 507ZM577 395L722 401L769 532L707 564L628 531Z',null,seam,4)
 path('M306 416L463 404M585 412L723 417M284 492L411 466L445 389M633 519L708 548L764 520',null,'#7793bb',3)
 for(const x of [405,521,664])path('M'+x+' 294l-10 57h18l10 -57Z','#202635',light,3)
 path('M591 301L697 306L702 345L596 341Z','#493833',seam)
 path('M266 0H830L781 97L701 126L692 312Q548 282 388 302Q431 248 356 88L245 68Z',grad(297,98,715,232,'#af7345','#393949','#212330','#121720','#323747'),'#c1844d')
 path('M396 284Q493 257 573 272M405 257L508 231M399 216L476 205M251 55L366 76M763 53L824 13',null,'#7f8792',3)
 flush(4,13)
 for(let j=0;j<20;j++){
  const x=339+j*13
  path('M'+x+' -6q-18 58 13 95t-21 '+(71+40*Math.sin(j))+'q35 -25 36 -82L'+(x+20)+' -5',j%3?'#462e29':'#603a29',j%4?'#935331':'#ffb65f',3)
 }
 flush(5,20)
 // Box side, underside and face, including perspective lettering.
 path('M663 155L733 123L775 439L694 465Z','#19202d','#8595a3',4)
 path('M695 464L773 432L1101 498L945 548Z',grad(856,483,859,535,'#2c3953','#6589ab'),'#91abc1')
 path('M733 123L1053 268L1100 495L773 432Z',grad(755,223,1058,428,'#2c313c','#141820','#37404f'),'#b9c9de',5)
 path('M947 468L1082 422L1093 484L1010 490Z','#97d90f',null)
 g.save();g.transform(1,.373,.13,1,757,169)
 function type(t,x,y,size,c){
  g.font='900 '+size+'px Arial';g.fillStyle=c;g.fillText(t,x,y)
 }
 type('NVIDIA',34,25,23,'#fff');type('GEFORCE',0,97,36,'#fff')
 type('RTX',0,151,53,'#fff');type('5090',0,221,69,'#a4ef21')
 g.fillStyle='#92d833';g.fillRect(2,5,27,22)
 for(let i=0;i<2;i++){
  const x=203+55*i
  g.beginPath();g.ellipse(x,124,27,53,-.17,0,Math.PI*2);g.strokeStyle='#8193af';g.lineWidth=4;g.stroke()
  for(let j=0;j<11;j++){const a=j*.571;path('M'+x+' 124q15 0 '+(24*Math.cos(a)+6*Math.sin(a))+' '+48*Math.sin(a),null,'#6e88a9',3)}
 }
 g.restore()
 path('M756 66Q780 22 857 7L1010 231Q1089 354 1098 425L1102 503L1074 535L1010 548Q997 545 1015 534L1045 512L1001 537Q984 529 997 522L1034 490Q1048 455 1036 417L896 243Q782 158 756 66Z',grad(961,358,1054,281,'#814029','#bc6c3e','#fdac69','#ffcf81'),'#ffb25e')
 path('M1044 427L1093 418M1032 517L1061 494L1073 452M1049 529L1083 498L1088 463',null,'#85452e',5)
 flush(6,37)
 const out=[]
 for(let i=0;i<1080*960;i++){
  const j=i*4
  for(let h=layers.length-1;h>=0;h--){
   const [a,id,z]=layers[h]
   if(a[j+3]<120)continue
   const x=i%1080,y=Math.floor(i/1080)
   const lum=Math.max(a[j],a[j+1],a[j+2])/255
   if(Math.random()<.135+.24*lum)
    out.push((x-540)/3,(480-y)/3,z+Math.sin(x*.014)*4,id,a[j]/255,a[j+1]/255,a[j+2]/255,Math.random())
   break
  }
 }
 return new Float32Array(out)
}
