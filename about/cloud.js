// ByteBridge Hardware Tester 0.7.0 — same six models, fan motion and pointer falloff.
export const poses=[ // pitch, yaw, roll, projected width and height in model units
 [.41,-.49,-.33,258,203],[.72,-.28,.48,211,197],[.40,-.48,.35,254,182],
 [.43,.39,-.27,221,238],[.42,-.49,.34,252,174],[.53,-.42,-.40,209,221],
 [.04,.02,0,292,166],[.11,-.26,.05,193,245],[.52,-.36,.27,245,191],[.32,.19,-.13,238,193]
]
const {sin,cos,random:rand,PI,abs,sqrt,hypot,min,max}=Math, TAU=2*PI
const white=[.90,.96,1],pale=[.58,.8,1],blue=[.21,.49,1],navy=[.09,.22,.52],
 gold=[1,.59,.19],sun=[1,.84,.52],copper=[.8,.33,.06]
export function model(which,density,lit=5,layer=""){
 const data=[]
 // Fourth coordinate is the rotation centre of a moving fan, zero for fixed parts.
 function dot(x,y,z,c,l=1,rotor=0){
  const u=rand(),v=rand()
  const blur=u<.032?8:u<.21?1.9:.66
  l*=.29+.9*v*v
  data.push(x+(rand()-.5)*blur,y+(rand()-.5)*blur,z+(rand()-.5)*blur,rotor,
    c[0]*l,c[1]*l,c[2]*l,rand())
 }
 function line(x,y,z,X,Y,Z,c,n=1.1,l=1){
  const count=hypot(X-x,Y-y,Z-z)*n*density
  for(let i=0;i<count;i++){
   const t=(i+rand())/count
   dot(x+t*(X-x),y+t*(Y-y),z+t*(Z-z),c,l)
  }
 }
 function flat(x,y,z,w,h,c,n,l=1){
  for(let i=0;i<w*h*n*density;i++)dot(x+(rand()-.5)*w,y+(rand()-.5)*h,z,c,l)
 }
 function edge(x,y,z,w,h,c,n=1,l=1){
  for(let i of [-1,1]){
   line(x-w/2,y+i*h/2,z,x+w/2,y+i*h/2,z,c,n,l)
   line(x+i*w/2,y-h/2,z,x+i*w/2,y+h/2,z,c,n,l)
  }
 }
 function box(x,y,z,w,h,d,c,n=.5,sides=c){
  edge(x,y,z,w,h,c,n*1.6)
  flat(x,y,z,w,h,c,n*.36,.76)
  edge(x,y,z-d,w,h,sides,n,.55)
  for(let i of [-1,1]){
   for(let j of [-1,1])line(x+i*w/2,y+j*h/2,z,x+i*w/2,y+j*h/2,z-d,c,n*1.4)
   for(let k=0;k<(h+w)*d*n*.45*density;k++){
    const zz=z-rand()*d
    if(rand()<w/(w+h))dot(x+(rand()-.5)*w,y+i*h/2,zz,i>0?c:sides,i>0?1:.5)
    else dot(x+i*w/2,y+(rand()-.5)*h,zz,sides,.67)
   }
  }
 }
 function circle(x,y,z,r,c,n=1,w=.65,l=1){
  for(let i=0;i<TAU*r*n*density;i++){
   const a=TAU*rand(),rr=r+(rand()-.5)*w
   dot(x+cos(a)*rr,y+sin(a)*rr,z,c,l)
  }
 }
 function pins(x,y,z,count,w,h,gap){
  for(let i=0;i<count;i++){
   if(i===gap||i===gap+1)continue
   const a=x+i*w
   line(a,y,z,a,y-h,z,i%3?gold:sun,2.4,1.26)
   line(a+.5,y,z,a+.5,y-h,z,gold,1.4)
  }
 }
 function bolt(x,y,z,r=2){circle(x,y,z,r,white,1.9);line(x-r,y,z,x+r,y,z,gold,1.5)}
 function fan(x){
  for(const [r,z,c,w] of [[50,16,blue,2],[47,18,pale,.8],[45,17,gold,1.3],[43,15,copper,1.4],[12,20,sun,1],[10,21,blue,2],[8,22,pale,1]])
   circle(x,0,z,r,c,1.55,w,1.14)
  // Eleven curved, pitched blades with leading edges and open gaps.
  for(let k=0;k<11;k++)for(let i=0;i<605*density;i++){
   const f=sqrt(rand()),u=rand(),a=k*TAU/11+.6*f+.385*u-.1*sin(PI*f)
   const r=11+f*(31-2*u),dx=cos(a)*r,dy=sin(a)*r
   dot(x+dx,dy,13+5*u+1.6*sin(f*PI),u>.91?white:u>.56?pale:f>.88?blue:navy,.6+.49*u,x)
  }
  for(let i=0;i<210*density;i++){
   const a=TAU*rand(),r=7*sqrt(rand())
   dot(x+cos(a)*r,sin(a)*r,22,rand()<.52?gold:sun,1.2)
  }
 }
 // Laptop reference: a dual-blower board, two soldered BGA packages
 // and a removable 260-contact DDR4 SO-DIMM. Not a desktop PCIe card.
 function blower(x,r){
  for(const [f,c] of [[1,blue],[.95,pale],[.88,blue],[.32,pale],[.26,gold]])
   circle(x,0,9,r*f,c,2,1.3)
  for(let blade=0;blade<43;blade++){
   for(let i=0;i<r*2.7*density;i++){
    const u=rand(),v=rand(),a=blade*TAU/43-.38*u*u+.035*v,d=r*(.33+.56*u)
    dot(x+d*cos(a),d*sin(a),6+3*v,v>.75?white:blue,1,x)
   }
  }
  for(let i=0;i<r*9*density;i++){
   const a=rand()*TAU,d=.24*r*sqrt(rand())
   dot(x+d*cos(a),d*sin(a),10,rand()<.3?sun:navy)
  }
  for(let k=-r*.77;k<r*.8;k+=1.55)
   line(x+k,r,1,x+k,r+11,8,k%3<1?pale:blue,2)
  box(x,r+6,3,r*1.65,11,4,navy,.4)
 }
 function tube(path,z){
  for(let i=1;i<path.length;i++){
   const [x,y]=path[i-1],[u,v]=path[i]
   const n=hypot(u-x,v-y)
   for(let k=0;k<14;k++){
    const a=TAU*k/14,dx=2.6*cos(a)*(y-v)/n,dy=2.6*cos(a)*(u-x)/n
    line(x+dx,y+dy,z+1.6*sin(a),u+dx,v+dy,z+1.6*sin(a),k===3?sun:k<7?gold:copper,1.25)
   }
  }
 }
 function packageBGA(x,y,w,h,dx,dy){
  box(x,y,5,w,h,4,blue,.8,navy)
  edge(x,y,5,w-2,h-2,pale,1.7)
  for(let s of [-1,1]){
   for(let i=-w*.4;i<w*.42;i+=5)
    box(x+i,y+s*h*.416,6.6,2.4,1.4,1.3,i%3>1?gold:pale,2)
   for(let j=-h*.31;j<h*.34;j+=5)
    box(x+s*w*.41,y+j,6.6,1.6,2.3,1.3,pale,2)
  }
  box(x,y,8,dx,dy,3,navy,.92,pale)
  edge(x,y,8,dx,dy,sun,2.8)
  for(let i=-dx*.45;i<dx*.46;i+=3)
   line(x+i,y-dy*.45,8,x+i,y+dy*.45,8,i>0?blue:pale,.85)
  for(let i=0;i<6;i++)line(x-w/2+2,y-h/2+2+i,6,x-w/2+8-i,y-h/2+2+i,6,gold,4)
 }
 function traces(x,y,w,h){
  for(let s of [-1,1])for(let i=-12;i<=12;i++){
   const X=x+s*w,Y=y+i*h/13
   line(X,Y,1,X+s*12,Y,1,blue,1.5)
   line(X+s*12,Y,1,X+s*24,Y+i*.86,1,i%4?blue:gold,1.6)
   circle(X+s*24,Y+i*.86,1,1,pale,1)
  }
 }
 if(which===17){
  // Removable bottom shell and three battery cells, in board coordinates.
  if(layer==="battery"){
   for(let j=-1;j<=1;j++){
    box(68*j,0,3,65,35,6,navy,.67)
    edge(68*j,0,4,63,33,pale,1)
    for(let k=0;k<4;k++)line(68*j-19,9-k*4,5,68*j+8-k*3,9-k*4,5,blue,2)
   }
   box(0,19,3,26,4,4,gold,2)
  }else{
   box(0,0,0,244,157,3,navy,.37)
   edge(0,0,0,244,157,pale,2)
   for(let a of [-1,1]){
    for(let b of [-1,1])bolt(113*a,69*b,1)
    for(let i=-12;i<=12;i++)line(80*a+i*2,8,1,80*a+i*2,42,1,blue,1.8)
   }
  }
 }else if(which===13){
  function coolerSide(s){
    box(34*s,5,6,40,34,6,copper,.9)
    for(let a of [-1,1])for(let b of [-1,1])bolt(34*s+a*20,5+b*17,8,2)
    for(let j=0;j<2;j++)tube([[34*s,1+j*8],[56*s,1+j*8],[82*s,27+j*8],[124*s,27+j*8]],10)
  }
  if(layer==="cooler"){
   for(const s of [-1,1])coolerSide(s)
   tube([[-46,12],[46,12]],13)
   return new Float32Array(data)
  }
  // Irregular PCB with cut-outs for the blowers and the battery.
  box(0,0,0,158,120,3,blue,.57,navy)
  for(const s of [-1,1]){
   box(109*s,-45,0,60,21,3,blue,.75)
   box(134*s,-12,0,11,49,3,blue,.7)
   blower(104*s,24)
   for(let y of [-44,-21,0]){
    box(135*s,y,8,15,14,8,pale,1)
    line(143*s,y-5,4,143*s,y+5,4,gold,4)
   }
   for(let x of [65,119])bolt(x*s,-49,2,2.8)
   for(let i=0;i<9;i++)box(s*(11+i*7),43,5,5,8,5,i%3?navy:pale,1.2)
   if(layer!=="pcb")coolerSide(s)
   box(69*s,-25,4,12,35,3,navy,1.1)
   for(let k=-40;k<-10;k+=2)line(65*s,k,4,73*s,k,4,sun,2)
  }
  if(layer==="pcb")return new Float32Array(data)
  tube([[-46,12],[46,12]],13)
  for(let j=0;j<2;j++){
   box(0,-24-18*j,4,89,16,3,navy,.9)
   for(let k=-4;k<=4;k++)box(9*k,-24-18*j,6,7,10,2,blue,1.2)
   pins(-40,-30-18*j,5,52,1.55,2,25)
  }
  for(let x=-70;x<=70;x+=35)box(x,56,4,20,7,4,pale,1)
  box(0,-61,4,36,8,6,pale,1)
 }else if(which===14){
  // Mobile processor with an exposed rectangular die and solder joints.
  box(0,0,0,220,122,4,navy,.48)
  traces(0,0,69,32)
  for(let x=-66;x<=66;x+=3)for(let y of [-45,45])circle(x,y,1,1.1,sun,2)
  packageBGA(0,0,138,88,84,38)
  for(let s of [-1,1]){
   for(let x=-60;x<=60;x+=11)box(x,54*s,4,7,5,4,blue,1.2)
   for(let y of [-46,46])bolt(99*s,y,2,5)
  }
 }else if(which===15){
  // 69.6 × 30 mm aspect ratio, offset key, cut-outs for side clips.
  const start=data.length
  box(0,0,0,232,100,4,blue,.84,navy)
  edge(0,0,1,230,98,pale,1.5)
  for(let i=0;i<4;i++){
   const x=-84+i*56
   box(x,7,6,45,54,5,navy,1,pale)
   edge(x,7,6,42,51,pale,1.6)
   for(let j=-4;j<=4;j++)line(x+j*4,-21,1,x+j*4,-36,1,pale,1)
   for(let j=-2;j<=2;j++)box(x+j*8,41,3,4,2,2,j?white:gold,1.8)
   circle(x-16,28,7,1.4,sun,2)
  }
  pins(-111,-36,1,132,1.7,14,72)
  let write=start
  for(let i=start;i<data.length;i+=8){
   if((abs(data[i]-13.9)<2.1&&data[i+1]<-33)||(abs(data[i])>110&&abs(data[i+1]-7)<5))continue
   for(let k=0;k<8;k++)data[write++]=data[i+k]
  }
  data.length=write
 }else if(which===16){
  // GPU close-up: VRAM surrounds the package on the motherboard.
  if(layer!=="chip"){
  box(-39,0,0,172,140,4,blue,.45,navy)
  box(83,-51,0,73,28,4,navy,.7)
  traces(-40,0,41,30)
  }
  packageBGA(-40,0,76,76,42,42)
  for(let s of [-1,1])for(let k of [-1,1]){
   box(-40+18*k,53*s,5,30,20,5,navy,1.12,pale)
   box(-40+54*s,18*k,5,20,30,5,navy,1.12,pale)
   edge(-40+18*k,53*s,6,30,20,pale,1.45)
   edge(-40+54*s,18*k,6,20,30,pale,1.45)
   bolt(-40+44*k,44*s,4,3)
  }
  if(layer==="chip")return new Float32Array(data)
  for(let j=-4;j<=4;j++)box(36,j*10,5,11,7,5,pale,.82)
  blower(86,35)
  for(let j=0;j<2;j++)tube([[-105,61+j*7],[-92,74+j*7],[24,74+j*7],[56,42+j*7],[116,42+j*7]],10)
 }else if(which>=10&&which<=12){
  // Open notebook. Build the lid in screen coordinates and pivot it at the hinge.
  const charging=which===11,inspection=which===12
  box(0,0,0,244,148,4,blue,.46,navy)
  edge(0,0,1,242,146,pale,2)
  edge(0,0,2,231,134,white,1.7)
  flat(0,0,1,229,132,navy,.28,.7)
  circle(0,70,3,1.3,sun,4)
  if(charging){
   edge(-4,0,4,98,48,white,4)
   box(49,0,5,7,18,3,pale,3)
   for(let j=0;j<4;j++)box(-39+j*23,0,5,16,34,2,j===3?navy:gold,2.2)
  }else if(inspection){
   for(let j=-1;j<=1;j++){
    box(57*j,0,4,48,76,2,[blue,pale,gold][j+1],.98)
    edge(57*j,0,5,48,76,white,1)
   }
  }else{
   for(let r=38;r<42;r++)circle(0,0,4,r,r===41?white:blue,3)
   for(let j=-3;j<=3;j++){
    line(-22,1+j,6,-6,-15+j,6,gold,7,1.4)
    line(-6,-15+j,6,24,16+j,6,sun,7,1.3)
   }
  }
  for(let i=0;i<data.length;i+=8){
   const y=data[i+1]+74,z=data[i+2]
   data[i+1]=y*.984+z*.178-49
   data[i+2]=-61-y*.178+z*.984
  }
  // Deck, keycaps and the recessed trackpad share a horizontal plane.
  if(layer==="lid")return new Float32Array(data)
  if(layer==="deck")data.length=0
  const start=data.length
  box(0,0,0,244,157,9,blue,.56,navy)
  edge(0,0,0,244,157,pale,2)
  for(const s of [-1,1]){
   box(87*s,75,4,37,5,6,gold,1.5)
   for(let n=0;n<28;n++)line(109*s,59-n*3,1,116*s,59-n*3,1,pale,1.8)
  }
  for(let row=0;row<6;row++)for(let col=0;col<15;col++){
   if(row===5&&col>3&&col<10)continue
   const space=row===5&&col===3
   const accent=inspection&&((row===2&&col===2)||(row===3&&col>0&&col<4))
   box(-96.6+13.8*col+(space?34.5:0),57-row*14,2,space?81:11.8,11,2,accent?gold:navy,1.15,blue)
   edge(-96.6+13.8*col+(space?34.5:0),57-row*14,2,space?81:11.8,11,pale,.82)
  }
  edge(-9,-47,1,76,42,inspection?gold:white,2.6)
  flat(-9,-47,1,76,42,pale,.36)
  for(let i=start;i<data.length;i+=8){
   const y=data[i+1]
   data[i+1]=data[i+2]-49
   data[i+2]=17-y
  }
  for(const x of [-122,122]){
   for(let j=0;j<13;j++)line(x,-51,-53+j*2,x,-56,-53+j*2,blue,3)
   for(const z of [-14,6,29])line(x,-54,z,x,-54,z+12,pale,3)
  }
  if(charging){
   box(-137,-53,-13,29,9,10,gold,2)
   for(let j=0;j<45;j++){
    const cord=t=>[-151-44*sin(t*2.7),-54,100*t-18]
    line(...cord(j/45),...cord((j+1)/45),sun,6)
   }
  }
 }else if(which===0){
  // GPU PCB, two fans, perforated bracket, PCIe edge, fins and faceted shroud.
  box(0,0,-13,233,108,4,navy,.29)
  box(-121,-4,12,4,140,38,pale,.63,blue)
  for(const y of [-44,-18,8,34])edge(-124,y,14,6,16,gold,1.5)
  box(-113,64,10,19,3,35,white,.49)
  pins(-104,-55,-13,61,2.38,10,11)
  for(let x=-113;x<116;x+=2.6){
   line(x,52,-12,x,52,10,x%4>1?white:blue,1.19)
   line(x,-52,-12,x,-52,10,pale,.69)
   if(abs(x)<9||abs(x)>105)line(x,-50,1,x,50,1,blue,.56)
  }
  for(let y=-49;y<50;y+=2.6)line(116,y,-13,116,y,10,pale,.98)
  for(let s of [-1,1]){
   fan(56*s)
   for(let t of [-1,1]){
    const c=t===s?gold:pale
    line(0,t*31,19,22*s,t*53,19,c,2.7)
    line(22*s,53*t,19,103*s,53*t,19,white,2.2)
    line(105*s,52*t,19,117*s,t*39,19,c,2.3)
    line(s*117,39*t,19,s*117,0,19,blue,2.4)
    for(let n=0;n<6;n++)line(s*(75+n*4),49*t,20,s*(106+n*1.3),t*(33-n*4),20,n%3?pale:gold,1.22)
    bolt(104*s,42*t,21)
   }
  }
  for(let i=0;i<5700*density;i++){
   const x=(rand()-.5)*230,y=(rand()-.5)*104
   if(hypot(abs(x)-56,y)>49)dot(x,y,17,rand()<.5?blue:pale,.87)
  }
  for(let n=0;n<3;n++)line(-8+n*5,-8,22,-2+n*5,9,22,sun,2.8)
  for(let i=0;i<8;i++)box(68+i*4.5,53,-3,3.8,7,9,gold,.5)
 }else if(which===7){
  // Delivery mascot with a visor, peaked cap and taped parcel.
  function oval(x,y,z,a,b,c,color,n){
   for(let i=0;i<n*density;i++){
    const u=rand()*TAU,v=2*rand()-1,t=sqrt(1-v*v)
    dot(x+a*t*cos(u),y+b*v,z+c*t*sin(u),color)
   }
  }
  oval(0,-17,-12,49,47,26,blue,6300)
  oval(0,51,0,43,38,33,pale,6000)
  oval(0,49,24,39,24,13,navy,2900)
  for(let i=0;i<2000*density;i++){
   const a=rand()*TAU
   dot(39*cos(a),49+24*sin(a),28,white)
  }
  for(const s of [-1,1]){
   oval(s*15,51,37,3,7,2,sun,550)
   oval(s*44,48,0,5,11,9,gold,630)
   oval(s*26,-76,-8,14,24,14,blue,1600)
   oval(s*27,-97,0,21,10,23,pale,1900)
   oval(s*55,-18,9,15,32,18,blue,2200)
   oval(s*53,-41,41,13,14,14,white,1300)
  }
  oval(0,77,-3,44,22,34,blue,4200)
  oval(0,72,28,47,4,29,gold,2300)
  for(const x of [-7,6]){
   line(x-4,78,32,x-4,92,32,white,7)
   for(let y of [81.5,88.5])circle(x,y,32,3.8,white,3)
  }
  box(0,-33,58,98,69,46,copper,1.3,gold)
  edge(0,-33,59,98,69,sun,3)
  flat(0,-33,60,13,69,gold,1.9)
  for(let x=-6;x<=6;x++)line(x,2,12,x,2,59,sun,2)
  flat(-29,-22,60,25,17,white,2)
  for(let x=22;x<42;x+=3)line(x,-59,60,x,-49,60,white,3)
 }else if(which===8){
  // Banknotes, layered edges, embossed currency sign and paper band.
  for(let i=0;i<21;i++){
   const z=i*2-20
   edge(0,0,z,202,99,i%5?blue:pale,1.3,.85)
  }
  flat(0,0,20,201,98,navy,.49)
  for(const s of [-1,1]){
   edge(0,0,21*s,199,97,white,2.4)
   edge(0,0,21*s,185,84,pale,1.6)
   for(const t of [-1,1])circle(s*80,t*31,22,6,sun,3)
   for(let y=-39;y<=39;y+=2)line(50,y,22,89,y,22,blue,1)
  }
  for(let r=31;r<39;r+=2)circle(-26,0,23,r,r===31?gold:pale,2)
  for(let i=-2;i<=2;i++){
   line(-35+i,-22,25,-35+i,21,25,sun,4)
   line(-40,21+i,25,-22,21+i,25,sun,4)
   line(-40,i,25,-22,i,25,sun,4)
   line(-41,-10+i,25,-18,-10+i,25,sun,4)
   for(let j=0;j<90*density;j++){
    const a=PI*(rand()-.5);dot(-22+(10+i)*cos(a),10+(10+i)*sin(a),25,sun)
   }
  }
  box(33,0,24,28,104,48,gold,2,sun)
  edge(33,0,25,28,104,white,2)
 }else if(which===9){
  // Open handbook, curved leaves and a verification seal.
  for(const s of [-1,1]){
   for(let x=0;x<=100;x++){
    const z=16*sin(PI*x/112)
    line(x*s,-67,z,x*s,67,z,navy,.48)
    for(const t of [-1,1])for(let i=0;i<6;i++)dot(s*x,t*67,z-i*2,i?blue:white)
    for(const t of [-1,1])dot(s*x,t*71,z-13,gold,2)
    if(x>12&&x<87){
     for(let j=0;j<10;j++){
      if(s>0&&j<6||j%3===2&&x>62)continue
      for(let i=0;i<(j===0?10:4)*density;i++)dot(s*x,48-j*11+rand()*(j?1:5),z+2,j?pale:sun)
     }
    }
   }
   for(let i=0;i<6;i++)line(100*s,-67,6-i*2,100*s,67,6-i*2,i?blue:white,2)
   line(s*104,-71,-9,s*104,71,-9,gold,3)
  }
  for(let r=24;r<=27;r++)circle(49,23,20,r,pale,2)
  for(let i=-2;i<=2;i++){
   line(33,24+i,22,45,12+i,22,gold,4)
   line(45,12+i,22,66,36+i,22,sun,4)
  }
  flat(-72,-58,17,13,52,gold,2)
 }else if(which===1){
  // Ceramic carrier, dense contact array, lid and chiplets.
  box(0,0,-4,146,146,7,blue,.76)
  for(let x=-68;x<=68;x+=4)for(let y=-68;y<=68;y+=4){
   if(abs(x)<54&&abs(y)<54)continue
   line(x,y,-4,x,y,4,gold,1.6)
   circle(x,y,4,1,sun,.65)
  }
  box(0,0,11,113,113,11,pale,.8,blue)
  edge(0,0,12,107,107,white,2)
  box(0,0,16,88,84,5,navy,.55)
  for(let i of [-1,1])for(let j of [-1,1]){
   box(21*i,20*j,20,37,35,4,i===j?blue:gold,1)
   for(let k=-15;k<16;k+=3)line(i*21+k,j*20-14,21,i*21+k,j*20+14,21,i===j?pale:sun,1)
  }
  for(let k=-36;k<=36;k+=3)for(let j of [-1,1]){
   line(k,43*j,16,k,54*j,13,gold,1.5)
   line(44*j,k,16,54*j,k,13,pale,1.4)
  }
 }else if(which===2){
  // Two offset DIMMs with separate edge contacts and memory packages.
  for(let s of [-1,1]){
   const y=34*s,x=10*s,z=-16*s
   box(x,y,z,223,51,3,blue,.7)
   pins(x-106,y-21,z+1,85,2.51,10,45)
   box(x,y+21,z+4,221,8,6,pale,.88)
   for(let k=0;k<8;k++){
    const a=x-92+k*26+(k>3?3:0)
    box(a,y-1,z+5,20,27,5,navy,1.3)
    edge(a,y-1,z+5,20,27,pale,1.4)
    for(let j=0;j<7;j++)line(a-8+j*2.7,y+13,z+4,a-8+j*2.7,y+17,z+1,gold,1.4)
    line(a-6,y+6,z+6,a+3,y+6,z+6,pale,1)
    line(a-6,y+2,z+6,a,y+2,z+6,blue,1)
   }
   for(let j=-104;j<106;j+=5)line(x+j,y+24,z+4,x+j+3,y+30,z,white,1.6)
  }
 }else if(which===3){
  box(0,0,0,163,193,5,navy,.73)
  edge(0,0,1,163,193,pale,1.45)
  for(let x of [-75,75])for(let y of [-90,0,90])bolt(x,y,2,3)
  for(let i=-16;i<=16;i++){
   const x=i*1.35
   line(x,26,1,x,-6,1,i%4?blue:gold,.7)
   line(x,-6,1,30+x,-36,1,blue,.7)
   line(14,50+x,1,72,50+x,1,i%3?blue:gold,.69)
  }
  box(-11,44,5,60,62,4,pale,.77)
  edge(-11,44,8,53,55,white,1.6)
  box(-11,44,10,43,43,4,blue,.91)
  for(let i=-19;i<=19;i+=2.3)line(i-11,24,11,i-11,64,11,sun,1.18)
  for(let i=0;i<4;i++){
   box(34+9*i,39,9,5,94,8,i%2?blue:pale,.78)
   line(34+9*i,-6,10,34+9*i,84,10,gold,1.34)
   box(-67,5+i*23,18,23,19,17,pale,.61,blue)
   box(-18,-21-i*19,9,i%2?68:104,7,8,i%2?blue:pale,.75)
   line(-57,-21-i*19,10,6,-21-i*19,10,gold,1.5)
  }
  for(let i=0;i<11;i++)box(-46,12+7*i,11,6,5,10,gold,.88)
  box(48,-45,10,41,43,9,blue,.77)
  for(let i=-14;i<16;i+=4)line(45+i,-61,11,55+i,-29,11,pale,1.2)
  pins(25,-81,3,20,2.2,6,6)
  circle(24,-7,7,10,sun,2)
 }else if(which===4){
  // M.2 storage, controller and NAND packages.
  box(-4,0,0,222,70,6,blue,.91)
  edge(-4,0,1,222,70,pale,1.6)
  for(let k=0;k<28;k++){
   if(k===5||k===6)continue
   line(106,k*2.28-31,0,122,k*2.28-31,0,k%3?gold:sun,3)
  }
  for(let i=0;i<4;i++){
   const a=-73+46*i
   box(a,1,8,39,48,8,i===3?gold:navy,1.3)
   edge(a,1,9,37,46,i===3?sun:pale,1.2)
   for(let j=-14;j<=14;j+=3)for(let k of [-1,1])line(a+j,1+24*k,7,a+j,1+30*k,2,gold,2)
   if(i===3)for(let j=-12;j<=12;j+=2)line(a-13,j,10,a+13,j,10,blue,1.2)
   else for(let j=-2;j<2;j++)line(a-11,5+j*4,9,a+8+j*2,5+j*4,9,pale,1.5)
  }
  circle(-108,0,2,9,sun,3,3)
  for(let i=0;i<10;i++)box(95,-23+i*5,6,11,3,4,i%2?pale:gold,1)
 }else if(which===5){
  box(0,0,-4,143,190,20,navy,.62,blue)
  edge(0,0,1,139,186,white,2)
  for(let x of [-63,63])for(let y of [-87,0,87])bolt(x,y,2,3)
  for(let i=0;i<11700*density;i++){
   const r=12+sqrt(rand())*50,a=TAU*rand()
   dot(r*cos(a),23+r*sin(a),4,cos(a*3+1)>.55?pale:blue,.78)
  }
  for(let i=16;i<63;i+=4)circle(0,23,5,i,i%8?blue:pale,.7)
  for(let r of [7,11,15,62])circle(0,23,7,r,r===62?white:sun,2.4,1.3)
  for(let k=0;k<6;k++)bolt(10*cos(k*PI/3),23+10*sin(k*PI/3),8,1)
  box(35,-60,2,52,47,10,blue,.74)
  for(let i=0;i<15;i++)line(32+i,-54,11,2+i*.4,2,12,i%3?sun:gold,2)
  line(2,2,12,13,16,12,white,3)
  circle(38,-55,13,14,gold,3,3)
  circle(38,-55,14,8,white,2)
  pins(-57,-88,-4,30,2.6,8,10)
 }else{
  // Five faceted stars in a shallow arc. The unlit stars retain their outline.
  for(let i=0;i<5;i++){
   const j=i-2, x=j*54, y=12-j*j*8, z=12-j*j*5
   const active=i<lit, r=27-abs(j)*1.8, stripe=active?sun:blue
   const vertex=k=>{
    const a=PI/2+TAU*k/10-j*.13, rad=k%2?r*.49:r
    return [x+rad*cos(a),y+rad*sin(a),z]
   }
   for(let k=0;k<10;k++){
    const A=vertex(k),B=vertex(k+1)
    line(...A,...B,stripe,active?3:1.55,active?1.45:.66)
    if(!active)continue
    line(...A,x,y,z+10,k%2?gold:white,1.52,1.1)
    for(let n=0;n<480*density;n++){
     const d=sqrt(rand()),u=rand()
     dot(x*(1-d)+d*(A[0]*u+B[0]*(1-u)),y*(1-d)+d*(A[1]*u+B[1]*(1-u)),
      z+10*(1-d),rand()<.08?white:k%2?gold:sun,k%2?.63:.94)
    }
   }
  }
  for(let i=0;i<3100*density;i++){
   const x=(rand()-.5)*270
   dot(x,-43+sin(x*.023)*7+(rand()+rand()-1)*12,rand()*17,rand()<.45?blue:gold,.7)
  }
 }
 return new Float32Array(data)
}

// The pointer gently expands the surface. Displacement follows the offset
// vector itself so there is no hard hole at the centre or rim at the edge.
// Both renderers use a quartic falloff and the same model-relative limits.
// Area grows threefold. Scale the radius and retain the maximum displacement.
const reach=Math.sqrt(3), bend=.42/reach, drift=.076/reach
const vertex=`
attribute vec4 point, tint;
uniform vec3 angle, cs, sn;
uniform bool paper;
uniform float opacity;
uniform vec4 mouse;
uniform vec2 size, center, lag;
uniform float time, scale, pixel, pointSize, burst;
varying vec4 color;
vec2 rotate(vec2 v,float a){
 return vec2(v.x*cos(a)-v.y*sin(a),v.x*sin(a)+v.y*cos(a));
}
void main(){
 vec3 p=point.xyz;
 float seed=tint.w;
 if(point.w!=0.)p.xy=rotate(p.xy-vec2(point.w,0.),time*sign(point.w)*.58)+vec2(point.w,0.);
 float scatter=smoothstep(.0,1.,burst*(1.4-seed*.38));
 float theta=seed*892.19;
 vec3 jitter=vec3(cos(theta),sin(theta),sin(seed*211.));
 p+=jitter*(.32*sin(time*1.52+theta)+scatter*(42.+230.*fract(seed*17.)));
 // Shared rotations are constant across all particles in a draw.
 p.yz=vec2(p.y*cs.x-p.z*sn.x,p.y*sn.x+p.z*cs.x);
 p.xz=vec2(p.x*cs.y-p.z*sn.y,p.x*sn.y+p.z*cs.y);
 if(burst>0.)p.xy=rotate(p.xy,angle.z+scatter*.57);
 else p.xy=vec2(p.x*cs.z-p.y*sn.z,p.x*sn.z+p.y*cs.z);
 float perspective=600./(600.-p.z);
 vec2 screen=center+scale*vec2(p.x,-p.y)*perspective;
 vec2 d=screen-mouse.xy-lag*fract(seed*17.);
 float falloff=max(0.,1.-dot(d,d)/(mouse.w*mouse.w));
 float touch=falloff*falloff*mouse.z;
 screen+=touch*(${bend}*d+${drift}*mouse.w*jitter.xy);
 float brightness=.78+.12*sin(2.*time+seed*300.)+.16*touch;
 gl_Position=vec4((screen/size*2.-1.)*vec2(1.,-1.),0.,1.);
 gl_PointSize=max(1.,pixel*pointSize*(.66+seed*.91)*perspective*(1.+touch*.14));
 vec3 rgb=tint.rgb*brightness*(.97+p.z*.002);
 if(paper){
  float ink=clamp(.47-.27*rgb.g-.16*rgb.b,.045,.45);
  float warm=clamp(rgb.r-rgb.b,0.,1.);
  rgb=vec3(ink)+vec3(0.,.012,.035)+warm*vec3(.83,.31,-.28);
 }
 color=vec4(rgb,opacity*(1.-smoothstep(.25,1.,burst)));
}`
const fragment=`
precision mediump float;
varying vec4 color;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float r=dot(uv,uv);
 gl_FragColor=vec4(color.rgb,color.a*(1.-smoothstep(.07,1.,r)));
}`
export function gpu(canvas,gl){
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const buffer=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 for(const [name,offset] of [['point',0],['tint',16]]){
  const i=gl.getAttribLocation(program,name)
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,offset)
 }
 const u={}
 for(const key of ['opacity','cs','sn','paper','angle','mouse','lag','size','center','time','scale','pixel','pointSize','burst'])
  u[key]=gl.getUniformLocation(program,key)
 gl.enable(gl.BLEND)
 let n=0
 return {
  set(points,stream=false){n=points.length/8;gl.bufferData(gl.ARRAY_BUFFER,points,stream?gl.STREAM_DRAW:gl.STATIC_DRAW)},
  draw(v){
   gl.viewport(0,0,canvas.width,canvas.height)
   if(!v.overlay)gl.clear(gl.COLOR_BUFFER_BIT)
   const dst=v.paper?gl.ONE_MINUS_SRC_ALPHA:gl.ONE
   gl.blendFuncSeparate(gl.SRC_ALPHA,dst,gl.ONE,dst)
   gl.uniform1f(u.opacity,v.opacity??1)
   gl.uniform1i(u.paper,v.paper?1:0)
   gl.uniform3f(u.cs,cos(v.pitch),cos(v.yaw),cos(v.roll))
   gl.uniform3f(u.sn,sin(v.pitch),sin(v.yaw),sin(v.roll))
   if(v.burst)gl.uniform3f(u.angle,v.pitch,v.yaw,v.roll)
   gl.uniform4f(u.mouse,v.mx,v.my,v.power,v.radius)
   gl.uniform2f(u.lag,v.lagX,v.lagY)
   gl.uniform2f(u.size,v.w,v.h);gl.uniform2f(u.center,v.cx,v.cy)
   for(const key of ['scale','pixel','pointSize','time','burst'])gl.uniform1f(u[key],v[key])
   gl.drawArrays(gl.POINTS,0,n)
  },
  dispose(){
   gl.deleteBuffer(buffer);gl.deleteProgram(program)
   gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
 }
}
// Older drivers without WebGL use the same positions and projection on Canvas2D.
export function software(canvas){
 const ctx=canvas.getContext('2d')
 const strings=[]
 let a,colors,inkColors,packed
 return {
  set(points){
   a=points;colors=inkColors=null
  },
  draw(v){
   const {w,h,pixel,cx,cy,scale,time,burst,pitch,yaw,roll,power,mx,my,radius,lagX,lagY}=v
   ctx.setTransform(pixel,0,0,pixel,0,0);if(!v.overlay)ctx.clearRect(0,0,w,h)
   let palette=v.paper?inkColors:colors
   if(!palette){
    // Create only the palette in use. Reuse CSS strings when positions change.
    const n=a.length/8
    if(!packed||packed.length<n)packed=new Uint32Array(n)
    palette=[]
    for(let i=0,j=0;i<a.length;i+=8,j++){
     let r=a[i+4]*260,g=a[i+5]*260,b=a[i+6]*260
     if(v.paper){
      const l=max(.045,.47-.27*a[i+5]-.16*a[i+6]),w=max(0,min(1,a[i+4]-a[i+6]))
      r=(l+.83*w)*255;g=(l+.012+.31*w)*255;b=(l+.035-.28*w)*255
     }
     const key=(min(255,max(0,Math.round(r)))<<16)|(min(255,max(0,Math.round(g)))<<8)|min(255,max(0,Math.round(b)))
     if(packed[j]!==key||!strings[j]){
      strings[j]='#'+key.toString(16).padStart(6,'0')
      packed[j]=key
     }
     palette.push(strings[j])
    }
    if(v.paper)inkColors=palette;else colors=palette
   }
   ctx.globalCompositeOperation=v.paper?'source-over':'lighter';ctx.globalAlpha=(v.opacity??1)*.87*(1-burst*burst)
   const a0=cos(pitch),a1=sin(pitch),b0=cos(yaw),b1=sin(yaw),c0=cos(roll),c1=sin(roll)
   const f0=cos(time*.58),f1=sin(time*.58),r2=radius*radius
   for(let i=0;i<a.length;i+=8){
    let x=a[i],y=a[i+1],z=a[i+2],fan=a[i+3],seed=a[i+7]
    if(fan){
     const x0=x-fan,s=fan>0?f1:-f1
     x=x0*f0-y*s+fan;y=y*f0+x0*s
    }
    if(burst){
     const r=burst*burst*(45+225*(seed*17%1))
     x+=cos(seed*892)*r;y+=sin(seed*892)*r
    }
    const Y=y*a0-z*a1,Z=y*a1+z*a0,X=x*b0-Z*b1,depth=x*b1+Z*b0
    const k=scale*600/(600-depth)
    let px=cx+(X*c0-Y*c1)*k,py=cy-(X*c1+Y*c0)*k
    let touch=0
    if(power){
     const lag=seed*17%1,dx=px-mx-lagX*lag,dy=py-my-lagY*lag
     const falloff=1-(dx*dx+dy*dy)/r2
     if(falloff>0){
      touch=power*falloff*falloff
      px+=touch*(bend*dx+drift*radius*cos(seed*892.19))
      py+=touch*(bend*dy+drift*radius*sin(seed*892.19))
     }
    }
    const size=v.pointSize*(.55+seed*.64)*(1+.18*touch)
    ctx.fillStyle=palette[i/8];ctx.fillRect(px,py,size,size)
   }
  },
  dispose(){a=colors=inkColors=null}
 }
}
