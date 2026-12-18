import {gpu,software,model,poses} from "./cloud.js?v=frames1";

const {min,max,sin,cos,hypot,PI,random}=Math;
const clamp=x=>max(0,min(1,x));
const ease=x=>x*x*(3-2*x);
const low=navigator.deviceMemory<=4||innerWidth<700;
const pixel=()=>min(devicePixelRatio||1,low?1.4:1.75);
const motion=matchMedia("(prefers-reduced-motion: reduce)");
function sceneCloud(stage,changed){
  const which=+stage.dataset.model;
  const [pitch,yaw,roll,width,height]=poses[which];
  let canvas,engine,basic=false,inside=false,x=0,y=0,entry=performance.now(),duration=970;
  const v={power:0,mx:0,my:0,lagX:0,lagY:0};
  function shape(){
    const n=(basic?.24:low?.55:1)*(which<6?.52:1);
    engine.set(model(which,n,+(stage.dataset.lit||5)));
  }
  function resize(){
    v.w=stage.clientWidth;v.h=stage.clientHeight;
    v.pixel=basic?1:pixel();
    canvas.width=Math.round(v.w*v.pixel);canvas.height=Math.round(v.h*v.pixel);
    v.scale=min(v.w*.82/width,v.h*.86/height)*(which===0?.85:1);
    v.cx=v.w*.5;v.cy=v.h*.5;
    if(innerWidth<761)v.scale*=1.08;
    if(which===0){v.cx+=v.scale*16;v.cy+=v.scale*12}
    v.radius=Math.sqrt(3)*max(24,min(80,v.scale*19));
    v.pointSize=max(1.34,v.scale*.69+.65)*(basic?1.33:low?1.25:1);
    if(which<6)v.pointSize*=.85;
  }
  function create(fallback=false){
    canvas=document.createElement("canvas");
    stage.replaceChildren(canvas);
    let gl;
    if(!fallback){
      try{
        gl=canvas.getContext("webgl",{antialias:false,depth:false,stencil:false,alpha:true,powerPreference:"low-power"});
        if(gl)engine=gpu(canvas,gl);
      }catch{gl?.getExtension("WEBGL_lose_context")?.loseContext();return create(true)}
    }
    basic=!gl;
    if(basic)engine=software(canvas);
    else canvas.onwebglcontextlost=e=>{e.preventDefault();create(true);changed()};
    canvas.dataset.renderer=basic?"canvas":"webgl";
    canvas.onpointermove=e=>{
      const r=canvas.getBoundingClientRect();x=e.clientX-r.left;y=e.clientY-r.top;inside=true;
    };
    canvas.onpointerout=canvas.onpointercancel=()=>{inside=false};
    resize();shape();
  }
  create();
  return {
    resize,
    update(){shape();duration=530;entry=performance.now()},
    draw(time,now,dt,scatter,frozen){
      const on=inside&&!frozen;
      if(on){
        const gain=v.power?1-Math.exp(-dt/26):1;
        const dx=(v.mx-x)*gain,dy=(v.my-y)*gain;
        v.mx-=dx;v.my-=dy;v.lagX+=dx;v.lagY+=dy;
        const lag=v.power?Math.exp(-dt/76)*min(1,v.radius*.68/max(1,hypot(v.lagX,v.lagY))):0;
        v.lagX*=lag;v.lagY*=lag;
      }
      v.power+=((on?1:0)-v.power)*(1-Math.exp(-dt/(on?58:85)));
      if(frozen||(!on&&v.power<.003))v.power=v.lagX=v.lagY=0;
      v.time=time;
      v.burst=frozen?0:max(scatter,1-ease(clamp((now-entry)/duration)));
      v.pitch=pitch+.052*sin(time*.71)+v.power*(v.my/v.h-.5)*.24;
      v.yaw=yaw+.102*sin(time*.6)-v.power*(v.mx-v.cx)/v.w*.38;
      v.roll=roll+.028*sin(time*.5)+.095*v.burst;
      v.paper=!document.documentElement.classList.contains("dark");engine.draw(v);
    },
    dispose(){canvas.onwebglcontextlost=null;engine.dispose();canvas.remove()}
  };
}

class AboutStory extends HTMLElement {
 connectedCallback(){
  const nodes=[...this.querySelectorAll('bb-cloud')]
  let paused=motion.matches, frame=0, last=0, t=0
  const pause=this.querySelector('.bb-pause')
  const label=()=>{pause.textContent=paused?'▷  Запустить':'Ⅱ  Пауза';for(const n of nodes)n.style.animationPlayState=paused?'paused':'running'}
  label()
  pause.onclick=()=>{paused=!paused;label();request()}
  const request=()=>{if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
  function draw(now){
   frame=0
   if(!paused&&now-last<15){request();return}
   const dt=min(70,now-last);last=now
   if(!paused)t+=dt/1000
   let moving=false
   for(const node of nodes){
    if(!node.cloud)continue
    const b=node.getBoundingClientRect()
    if(b.bottom<0||b.top>innerHeight)continue
    moving=true
    const amount=ease(clamp(max(-b.top,b.bottom-innerHeight)/b.height*.94))
    node.cloud.draw(t,now,dt,amount,paused)
   }
   if(moving&&!paused)request()
  }
  const visible=new IntersectionObserver(entries=>{
   for(const e of entries){
    const n=e.target
    if(e.isIntersecting)n.cloud??=sceneCloud(n,request)
    else {n.cloud?.dispose();n.cloud=null}
   }
   request()
  },{rootMargin:'80px'})
  const size=new ResizeObserver(entries=>{for(const e of entries)e.target.cloud?.resize();request()})
  for(const n of nodes){visible.observe(n);size.observe(n)}
  const theme=new MutationObserver(request)
  theme.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
  const wake=()=>{cancelAnimationFrame(frame);frame=0;request()}
  document.addEventListener('visibilitychange',wake)
  addEventListener('scroll',request,{passive:true})
  this.cleanup=()=>{
   document.removeEventListener('visibilitychange',wake);theme.disconnect();visible.disconnect();size.disconnect();removeEventListener('scroll',request)
   cancelAnimationFrame(frame);for(const n of nodes){n.cloud?.dispose();n.cloud=null}
  }
 }
 disconnectedCallback(){this.cleanup?.()}
}
customElements.define('bb-story',AboutStory)
