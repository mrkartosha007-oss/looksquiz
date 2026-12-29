// Orthographic renderer for rotation about the vertical axis.
// Each scanline intersects the model in a set of textured 3D contour strips.
const portrait=new Image()
portrait.src=adamTexture
let headEvents
function mountHead(){
 headEvents?.abort()
 headEvents=new AbortController()
 const {signal}=headEvents
 const canvas=document.querySelector('.art canvas'), ctx=canvas.getContext('2d',{alpha:false})
 const N=canvas.width=canvas.height=840, k=N/1254
 const eyes=[]
 let gazeX=0,gazeY=0,wantX=0,wantY=0
 let rows,angle=0,drag=null,queued=false
 const {sin,cos,exp,sqrt,abs,max,min,PI}=Math
 const face=[[240,130,260],[370,240,340],[510,266,357],[585,270,337],[666,268,345],[723,246,341],[790,226,344],[854,219,355],[889,199,341],[970,106,354],[1005,70,348],[1023,32,315],[1026,1,285]]
 const hair=[[24,15],[60,160],[120,263],[220,337],[380,397],[530,411],[700,378],[820,371],[960,392],[1080,393],[1140,386],[1230,355]]
 function at(table,y,j=1){
  let i=1;while(i<table.length-1&&table[i][0]<y)i++
  const a=table[i-1],b=table[i];return a[j]+(b[j]-a[j])*min(1,max(0,(y-a[0])/(b[0]-a[0])))
 }
 function build(){
  ctx.drawImage(portrait,0,0,N,N)
  const tex=ctx.getImageData(0,0,N,N).data
  rows=Array.from({length:N},(_,r)=>{
   const y=r/k,line=[]
   const ink=x=>tex[(r*N+Math.round((x+627)*k))*4]
   function strip(count,point){
    let prev=false
    for(let i=0;i<=count;i++){
     let p=point(i/count)
     if(p)line.push(p[0]*k,p[1]*k,p[2],prev?1:0)
     prev=!!p
    }
   }
   if(y>780&&y<1192)strip(110,t=>{
    let a=(t-.5)*PI,x=sin(a)*174
    return [x,cos(a)*196-22,y>1030?ink(x):255-min(42,max(0,1030-y)*.36)]
   })
   if(y>=240&&y<1026){
    const w=at(face,y),z=at(face,y,2)
    strip(y>=578&&y<=604?720:240,t=>{
     let a=(t-.5)*PI,x=w*sin(a),u=abs(x)
     const bump=(cx,cy,dx,dy)=>exp(-(((u-cx)/dx)**2+((y-cy)/dy)**2))
     let dz=72*bump(0,734,43,43)+49*bump(0,677,37,96)+21*bump(49,757,26,24)
       -23*bump(123,591,72,41)+20*bump(150,669,90,52)+15*bump(0,849,82,18)
     // Map the visible opening of each eyelid to the face strip before projection.
     if(y>=578&&y<=604){
      const left=x<0,dx=x+620-(left?487:737),u=left?dx:-dx
      const top=579+.0039*(u+9)**2,bottom=601-.0028*(u-9)**2
      if(y>top&&y<bottom){
       const strand=left?abs(dx+22+(y-590)*.35)<2:abs(dx+2-(y-590)*.35)<2.6
       if(!strand)eyes.push({r,i:line.length+2,dx,dy:y-586})
      }
     }
     return [x-7,(z-40)*cos(a)**.72+40+dz,ink(x-7)*(1-.14*(1-cos(a)))]
    })
   }
   // Scalp and layered locks, tapering separately at the nape.
   if(y>33){
    const w=at(hair,y),h=w*1.14
    strip(300,t=>{
     const a=-.28+t*(PI+.56),b=a+.18*sin(y/159+2*a)+.00045*y
     const f=sin(31*b)+.52*sin(63*b+1)+.26*sin(109*b)
     if(y>1160+40*sin(23*b)+28*sin(51*b))return
     let d=1+.026*f+.016*cos(8*b)
     let glint=max(0,cos(38*b+2))**10*max(0,sin(y/81+5*b))**6
     return [w*cos(a)*d,-h*sin(a)*d-14,9+4*f+glint*78]
    })
   }
   // Outer fringe follows an ellipsoid with swept tips beyond its silhouette.
   const w=at(hair,y),limit=y<355?0:y<520?108:y<650?181:y<865?206:y<940?190:145
   strip(420,t=>{
    const x=(t-.5)*1080,u=abs(x),v=ink(x)
    if(u<limit||v>238)return
    let z=1.14*sqrt(max(0,w*w-x*x))+18
    if(u>w)z=18-(u-w)*.55
    if(y>640)z-=min(158,(y-640)*.57);z-=min(1,max(0,(y-360)/160))*max(0,z-369-(u-220)*.28)
    return [x,z,u>w*.87?min(v,16):v]
   })
   return new Float32Array(line)
  })
 }
 const frame=ctx.createImageData(N,N),pixels=new Uint32Array(frame.data.buffer),depth=new Float32Array(N)
 function render(){
  queued=false
  if(!rows||!canvas.isConnected)return
  const c=cos(angle),s=sin(angle)
  for(const eye of eyes){
   const x=eye.dx-gazeX,y=eye.dy-gazeY
   const radius=sqrt(x*x+y*y)
   const light=(x+5)**2+(y-4)**2<6
   rows[eye.r][eye.i]=radius>25?249:light?255:radius<13?3:radius>21?9:155+min(80,y*4)
  }
  pixels.fill(0xffffffff)
  for(let r=0;r<N;r++){
   let row=rows[r],px,pz,pv;depth.fill(-Infinity)
   for(let j=0;j<row.length;j+=4){
    let x=N/2+row[j]*c+row[j+1]*s,z=row[j+1]*c-row[j]*s,v=row[j+2]
    if(row[j+3]){
     for(let q=max(0,Math.ceil(min(px,x)));q<=max(px,x)&&q<N;q++){
      let m=(q-px)/(x-px||1),d=pz+(z-pz)*m
      if(d<depth[q])continue
      depth[q]=d
      const g=(pv+(v-pv)*m)|0
      pixels[r*N+q]=0xff000000|g*65793
     }
    }
    px=x;pz=z;pv=v
   }
   if(r>k*490&&r<k*1160){
    for(let i=3;i<N-3;i++){
     if(depth[i]>-Infinity&&(depth[i]-depth[i-3]>115||depth[i]-depth[i+3]>115)){
      pixels[r*N+i]=0xff090909
     }
    }
   }
  }
  ctx.putImageData(frame,0,0)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let target=0,last=0,spin=null,manual=false
 function schedule(){
  if(!queued){queued=true;requestAnimationFrame(update)}
 }
 function update(now){
  if(signal.aborted||!canvas.isConnected)return
  const dt=min(48,max(1,now-last))
  last=now
  if(spin){
   const t=reduced.matches?1:min(1,max(0,(now-spin.start)/spin.duration))
   angle=spin.from+spin.delta*(1-cos(t*PI))/2
   if(t===1){angle=target=0;spin=null;manual=false}
  }else{
   angle+=(target-angle)*(drag||reduced.matches?1:1-exp(-dt/115))
   if(abs(target-angle)<.001)angle=target
  }
  const ease=reduced.matches?1:1-exp(-dt/54)
  gazeX+=(wantX-gazeX)*ease
  gazeY+=(wantY-gazeY)*ease
  if(abs(wantX-gazeX)<.04)gazeX=wantX
  if(abs(wantY-gazeY)<.04)gazeY=wantY
  canvas.setAttribute('aria-valuenow',Math.round((angle*180/PI%360+360)%360)%360)
  render()
  if(spin||angle!==target||gazeX!==wantX||gazeY!==wantY)schedule()
 }
 function aim(a,x=0,y=0){
  if(a===target&&x===wantX&&y===wantY&&!spin)return
  wantX=x;wantY=y
  target=a
  if(!queued)last=performance.now()-16
  schedule()
 }
 function neutral(){
  if(!drag&&!spin&&!manual)aim(0)
 }
 window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||drag||spin||manual||reduced.matches)return
  if(document.querySelector('dialog[open]'))return neutral()
  const box=canvas.getBoundingClientRect()
  const dx=(e.clientX-box.left)/box.width-.5
  const dy=(e.clientY-box.top)/box.height-.47
  aim(.245*Math.tanh(dx*1.65),17*Math.tanh(dx*3),7*Math.tanh(dy*3.2))
 },{signal,passive:true})
 document.documentElement.addEventListener('pointerleave',neutral,{signal})
 window.addEventListener('blur',neutral,{signal})
 reduced.addEventListener('change',neutral,{signal})
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  wantX=wantY=0;schedule()
  spin=null;target=angle;drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag[0]
  if(abs(dx)>3)manual=true
  if(manual)aim(drag[1]+dx*5/canvas.clientWidth)
 }
 canvas.onlostpointercapture=()=>{drag=null}
 function reset(full=false){
  wantX=wantY=0
  const delta=-Math.atan2(sin(angle),cos(angle))
  spin={from:angle,delta:full?2*PI+delta:delta,start:performance.now(),duration:full?1700:480}
  schedule()
 }
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
  e.preventDefault()
  if(e.key==='Home')return reset()
  spin=null;manual=true;aim(target+(e.key==='ArrowRight'?1:-1)*PI/12)
 }
 canvas.ondblclick=()=>reset()
 document.querySelector('.spin').onclick=()=>reset(!manual||abs(sin(angle/2))<.01)
 portrait.decode().then(()=>{if(canvas.isConnected){build();render()}})
}





