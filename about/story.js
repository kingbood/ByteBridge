import {model,poses} from './cloud.js?v=flow1'
import {night} from './night.js'
const {sin,cos,min,max,hypot,random,PI}=Math
function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
// One persistent set of grains. Each grain has a position in every chapter.
function layouts(n){
 const first=[[.5,.51,.58],[.49,.16,.28],[.74,.84,.42],[.22,.81,.33],[.17,.23,.31],[.82,.21,.30]]
 const pool=[0,1,2,3,4,5,8,9].map(k=>model(k,.8))
 const street=night()
 return [0,1,2,3].map(step=>{
  const out=new Float32Array(n*9)
  for(let i=0;i<n;i++){
   const k=step?step+4:i<n*.39?0:1+i%5
   const a=step===1?street:pool[k],j=Math.floor((i*.61803398875%1)*a.length/8)*8
   const [x,y,size]=step?[.5,.5,step===1?1:.94]:first[k]
   const [pitch,yaw,roll,width]=step===1?[0,0,0,360]:poses[step?k+2:k]
   const scale=size/width
   let X=a[j],Y=a[j+1],Z=a[j+2]
   const yy=Y*cos(pitch)-Z*sin(pitch),zz=Y*sin(pitch)+Z*cos(pitch)
   const xx=X*cos(yaw)-zz*sin(yaw),z=X*sin(yaw)+zz*cos(yaw)
   const f=scale*600/(600-z)
   const lum=max(a[j+4],a[j+5],a[j+6])
   out.set([x+(xx*cos(roll)-yy*sin(roll))*f,y-(xx*sin(roll)+yy*cos(roll))*f,z*scale,
      min(1,step===1?.14+.9*lum:.17+.81*lum),k,a[j+3],X-a[j+3],Y,f],9*i)
  }
  return out
 })
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
class Story extends HTMLElement{
 connectedCallback(){
  const stages=[...this.querySelectorAll('.bb-art')]
  const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{alpha:true})
  cv.setAttribute('aria-hidden','true');this.append(cv)
  const tiny=innerWidth<750||navigator.deviceMemory<=4
  const n=tiny?12500:25000,clouds=layouts(n)
  const grains=Array.from({length:n},(_,i)=>{
   const a=random()*2*PI,r=random()**.6
   return [cos(a)*r,sin(a)*r,random()**3,random()]
  })
  let paused=reduce.matches,last=0,frame=0,time=0,mx=-1e4,my=0,previous=0,direction=1
  const button=this.querySelector('.bb-pause')
  function label(){button.textContent=paused?'▷  Запустить':'Ⅱ  Пауза'}
  label();button.onclick=()=>{paused=!paused;label();request()}
  function request(){if(!frame)frame=requestAnimationFrame(draw)}
  function move(e){mx=e.clientX;my=e.clientY;request()}
  function leave(){mx=-1e4}
  function draw(now){
   frame=0
   if(!paused&&now-last<32){request();return}
   time+=paused?0:min(65,now-last)/1000;last=now
   const root=cv.parentNode.getBoundingClientRect()
   if(root.bottom<0||root.top>innerHeight)return
   const mobile=innerWidth<=800
   const top=max(0,-root.top),h=min(innerHeight,root.height-top),w=root.width
   const px=min(devicePixelRatio*1.25,2,Math.sqrt(2350000/(innerHeight*w)))
   const cw=Math.round(w*px),ch=Math.round(innerHeight*px)
   if(cv.width!==cw||cv.height!==ch){
    cv.width=cw;cv.height=ch;cv.style.width=w+'px';cv.style.height=innerHeight+'px'
   }
   cv.style.transform='translateY('+top+'px)'
   const y0=root.top+top
   ctx.setTransform(px,0,0,px,0,0);ctx.clearRect(0,0,w,innerHeight)
   ctx.fillStyle=getComputedStyle(button).color
   const panels=stages.map(el=>{
    const b=el.getBoundingClientRect()
    return {x:b.left-root.left+b.width/2,y:b.top-y0+b.height/2,size:b.width}
   })
   const mid=innerHeight*(mobile?.35:.55)-y0
   let left=0
   while(left<2&&panels[left+1].y<mid)left++
   const A=panels[left],B=panels[left+1]
   const progress=(mid-A.y)/(B.y-A.y)
   const p=left+progress
   if(Math.abs(p-previous)>.0005)direction=p>previous?1:-1
   previous=p
   const t=mobile?(progress-.17)/.64:(progress-.21)/.58
   const R=A.size,unit=max(1.25,min(2.55,R*.0039))
   function paint(index,blend){
    const from=clouds[index],to=clouds[min(3,index+1)]
    const a=panels[index],b=panels[min(3,index+1)]
    const c=cos(time*2.7),s=sin(time*2.7)
    const cf=cos(time*.65),sf=sin(time*.65)
    const tilt=.105*sin(time*.78),bob=sin(time*1.13)
    for(let i=0;i<n;i++){
     const [u,v,lag,noise]=grains[i]
     // The leading core arrives first. Slower grains trace its arc in reverse on scroll-up.
     const q=blend*1.32-.32*(direction===1?lag:1-lag)
     const travel=ease((q-.26)/.48)
     const gather=ease(q/.33)*(1-ease((q-.67)/.33))
     const offset=4*travel*(1-travel)
     const k=9*i,d=q<.5?from:to,layer=d[k+4]
     const angle=tilt*d[k+2],z=d[k+1]-.5
     let dx=d[k]-.5+angle,dy=z+.013*sin(time*1.14+layer*2.4)
     if(layer===0&&d[k+5]){
      const spin=d[k+5]>0?sf:-sf
      const x=d[k+6]*(cf-1)-d[k+7]*spin,y=d[k+7]*(cf-1)+d[k+6]*spin
      dx+=(.835*x+.47*y)*d[k+8]
      dy+=(.285*x-.81*y)*d[k+8]
     }
     if(index===1&&q<.5||index===0&&q>=.5)dy=z+.009*bob
     const ball=(.048+.025*lag)*gather
     let x=a.x+(b.x-a.x)*travel+offset*(mobile?w*.44:0)+R*(dx*(1-gather)+(c*u-s*v)*ball)
     let y=a.y+(b.y-a.y)*travel+R*(dy*(1-gather)+(s*u+c*v)*ball+offset*.125*(travel-.5))
     if(y<0||y>h)continue
     if(!paused&&mx>0){
      const X=x-mx+root.left,Y=y-my+y0,F=max(0,1-(X*X+Y*Y)/(.043*R*R))
      x+=F*F*(.22*X+6*(noise-.5));y+=F*F*(.22*Y+6*(lag-.5))
     }
     const size=unit*(.56+.72*noise)*(1-.32*gather)
     ctx.globalAlpha=min(1,d[k+3]*(.82+.28*noise)*(1-.59*gather))
     ctx.fillRect(x,y,size,size)
    }
   }
   if(paused){
    for(let i=0;i<4;i++)if(panels[i].y+R/2>0&&panels[i].y-R/2<h)paint(i,0)
   }else{paint(left,t);request()}
  }
  const resize=new ResizeObserver(request)
  resize.observe(this)
  addEventListener('scroll',request,{passive:true});addEventListener('resize',request)
  this.addEventListener('pointermove',move);this.addEventListener('pointerleave',leave)
  const theme=new MutationObserver(request)
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  this.cleanup=()=>{
   cancelAnimationFrame(frame);resize.disconnect();theme.disconnect()
   removeEventListener('scroll',request);removeEventListener('resize',request)
   this.removeEventListener('pointermove',move);this.removeEventListener('pointerleave',leave)
   cv.remove()
  }
 }
 disconnectedCallback(){this.cleanup?.()}
}
customElements.define('bb-story',Story)
