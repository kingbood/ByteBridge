// Original neon driveway vignette. Sample layered silhouettes, glints and
// lettering at different depths so the camera can move past the foreground.
export function night(){
 const canvas=document.createElement('canvas'),s=3
 canvas.width=canvas.height=360*s
 const g=canvas.getContext('2d',{willReadFrequently:true})
 g.scale(s,s);g.lineCap='round';g.lineJoin='round'
 let z=0
 function path(d,w=1.6,v=230,fill=0){
  const p=new Path2D(d)
  if(fill){g.fillStyle='rgb('+fill+','+z+',0)';g.fill(p)}
  g.strokeStyle='rgb('+v+','+z+',0)';g.lineWidth=w;g.stroke(p)
 }
 function line(x,y,X,Y,w=1,v=160){path('M'+x+' '+y+'L'+X+' '+Y,w,v)}
 z=20
 for(let y=53;y<184;y+=8){
  const r=Math.sqrt(69**2-(y-117)**2)
  line(235-r,y,235+r,y,Math.max(1,5-(y-53)*.03),105)
 }
 for(let x=14;x<348;x+=12){
  const h=140+30*Math.random()
  path('M'+x+' 219v-'+(219-h)+'h11V219',.7,99,2)
  for(let y=h+5;y<210;y+=6)if(Math.random()<.54)line(x+2,y,x+6,y,1,160)
 }
 z=41
 function palm(x,y,k){
  g.save();g.translate(x,y);g.scale(k,k)
  path('M-16 226Q12 112 0 0L-3 0Q5 113 -23 226',1,160,40)
  for(const sign of [-1,1])for(let i=0;i<4;i++){
   g.save();g.scale(sign,1);g.rotate(i*.53-.72)
   path('M0 0Q38 -19 61 19Q35 -9 0 3Z',1,147,55)
   for(let j=7;j<56;j+=3){const h=j*j*.011-j*.39;line(j,h,j+4,h+10*Math.sin(j/18),1,145)}
   g.restore()
  }
  g.restore()
 }
 palm(300,94,.73);palm(50,76,.87)
 z=73
 path('M192 258L197 230L210 222L227 196Q256 188 284 196L302 222L314 226L319 257L302 263H206Z',2,194,12)
 path('M212 221L230 198Q255 193 281 198L298 221Z',1.8,181,31)
 path('M193 253L224 251L231 243H281L288 251H317M205 261V268H216V261M295 261V268H306V261',2,145)
 for(const x of [211,301]){
  line(x-11,234,x+11,234,6,255);line(x-35,234,x+34,234,.8,204)
  for(let y=270;y<325;y+=2){
   const r=Math.random()*12
   line(x-r,y,x+r,y,.8,185-(y-270)*2)
  }
 }
 for(let i=0;i<85;i++){let x=Math.random()*298;line(15+x,270+i*.8,24+x,270+i*.8,.7,56)}
 z=135
 // Back, denim seams and pockets
 path('M96 148Q91 170 76 202C57 246 72 271 79 340H181Q183 311 193 272Q210 224 174 158Z',2,225,47)
 path('M130 186L138 243L133 266L127 335M134 260Q159 253 179 245M133 265L104 256M92 163L175 168L178 184L132 189L86 178Z',1.6,212)
 path('M80 200L119 208L114 239L93 244L75 233ZM146 205L187 197L194 228L177 242L152 238ZM80 206L118 214M148 211L189 203',1.6,193)
 for(const x of [98,128,165])line(x,168,x-2,184,4,238)
 z=156
 path('M104 69Q103 79 79 86L86 131L96 155Q123 166 173 156L184 85L145 74L138 52Z',2.2,236,64)
 path('M93 151Q129 159 175 149M95 143L149 146M142 136L172 128',1.3,172)
 path('M93 84Q70 79 65 108L47 174L30 238L31 259L36 254L41 235L44 242L48 234L46 221L68 178L93 120',2,251,103)
 path('M63 113L87 124L99 80Q74 73 63 113Z',2,171,47)
 path('M34 227L45 229M33 233L46 234',2,255)
 z=170
 path('M102 32Q110 9 135 12Q161 14 159 48Q158 67 141 77L105 70Z',2,237,69)
 path('M149 38L178 42L163 34Q155 10 126 11Q101 13 96 37Z',2,218,58)
 path('M108 36Q77 32 84 70Q96 100 81 126Q117 112 112 77Q97 55 115 45Z',2,201,57)
 for(let i=0;i<5;i++)path('M'+(92+i*3)+' 43q-8 12 1 36q6 19 -6 37',1,151)
 z=198
 g.save();g.translate(148,106);g.transform(.98,.19,-.04,1,0,0)
 path('M0 0H120V89H0Z',2,249,21)
 path('M0 89L18 102H137V14L120 0V89Z',1.8,185,52)
 path('M0 0L16 -9H115L133 4L120 0Z',1.4,224,45)
 path('M72 84L118 63V84Z',1,204,165)
 g.fillStyle='rgb(255,209,0)'
 for(const [text,x,y,px] of [['GEFORCE',8,26,17],['RTX',7,53,28],['5090',7,78,26]]){
  g.font='900 '+px+'px Arial';g.fillText(text,x,y,66)
 }
 for(const x of [84,105]){
  g.beginPath();g.ellipse(x,44,10,16,0,0,7);g.strokeStyle='rgb(215,211,0)';g.lineWidth=1.7;g.stroke()
  for(let j=0;j<7;j++)line(x,44,x+9*Math.cos(j*.9),44+14*Math.sin(j*.9),1,155)
 }
 g.restore()
 z=230
 path('M162 78Q183 78 198 94L249 130Q273 149 276 181L272 201L259 211L239 215L245 210L256 202L256 184L232 150L181 121Z',2,252,117)
 path('M165 78Q181 75 209 101L190 131L162 119Z',2,236,56)
 path('M252 203L241 211M258 204L250 212M264 203L259 210M263 180L272 183',1.4,240)
 const pixels=g.getImageData(0,0,canvas.width,canvas.height).data,a=[]
 for(let i=0;i<pixels.length;i+=4){
  const c=pixels[i]/255
  if(Math.random()>.145*Math.pow(c,.78)*pixels[i+3]/255)continue
  let x=(i/4%canvas.width)/s,y=Math.floor(i/4/canvas.width)/s
  const depth=(pixels[i+1]-120)*.33
  a.push(x-180+Math.random()-.5,180-y,depth+Math.random()*1.8,0,c,c,c,Math.random())
 }
 return new Float32Array(a)
}
