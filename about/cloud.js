// ByteBridge Hardware Tester 0.7.0 — same six models, fan motion and pointer falloff.
export const poses=[ // pitch, yaw, roll, projected width and height in model units
 [.41,-.49,-.33,258,203],[.72,-.28,.48,211,197],[.40,-.48,.35,254,182],
 [.43,.39,-.27,221,238],[.42,-.49,.34,252,174],[.53,-.42,-.40,209,221],
 [.04,.02,0,292,166],[.11,-.26,.05,193,245],[.52,-.36,.27,245,191],[.32,.19,-.13,238,193]
]
const {sin,cos,random:rand,PI,abs,sqrt,hypot,min,max}=Math, TAU=2*PI
const white=[.90,.96,1],pale=[.58,.8,1],blue=[.21,.49,1],navy=[.09,.22,.52],
 gold=[1,.59,.19],sun=[1,.84,.52],copper=[.8,.33,.06]
export function model(which,density,lit=5){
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
 if(which===0){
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
