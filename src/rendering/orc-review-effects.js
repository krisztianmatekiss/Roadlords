import { trollCarryPoint } from './orc-mystic-figures.js';

// Bounded visual events; deterministic paths use clock time, not combat RNG.
export function installOrcReviewEffects(R){
 const events=[];let serial=0;R.orcReviewVisualEvents=events;
 const add=e=>{if(events.length>=256)events.shift();events.push(e);};
 R.orcReviewFx=(kind,u,t)=>{
  const e={id:++serial,kind,start:R.ROAD.clock,from:u.lane,offset:u.offset||0,to:t.lane,toOffset:t.offset||0};add(e);
  const actor=u.orcTransportId?R.state.units.find(v=>v.id===u.orcTransportId):u;
  if(actor){actor.orcVisualEvents=(actor.orcVisualEvents||[]).filter(v=>v.start+.6>R.ROAD.clock);actor.orcVisualEvents.push(e);if(actor.orcVisualEvents.length>24)actor.orcVisualEvents.shift();}
 };
 const payload=R.mpFactionUnitPayload;
 R.mpFactionUnitPayload=u=>{const p=payload(u),fx=u.orcVisualEvents?.filter(e=>e.start+.6>R.ROAD.clock);return fx?.length?{...p,orcVisualEvents:fx}:p;};
 const remote=R.roadRemoteUnitEffects;
 R.roadRemoteUnitEffects=(u,p,byId)=>{
  remote?.(u,p,byId);if(!p.orcVisualEvents?.length)return;u.orcSeenEvents||=new Set();
  for(const e of p.orcVisualEvents||[])if(!u.orcSeenEvents.has(e.id)){u.orcSeenEvents.add(e.id);add({...e,from:R.PATH_LENGTH-e.from,to:R.PATH_LENGTH-e.to,offset:-e.offset,toOffset:-e.toOffset});}
  if(u.orcSeenEvents.size>64)u.orcSeenEvents=new Set((p.orcVisualEvents||[]).map(e=>e.id));
 };
 const pose=R.battleFigurePose;
 R.battleFigurePose=(u,clock,dead=false)=>{const p=pose(u,clock,dead),a=u.orcSkill;return !dead&&a&&clock<a.end?{...p,orcSkill:a.kind,skillFrame:Math.min(7,Math.floor(Math.max(0,(clock-a.start)/(a.end-a.start))*8))}:p;};
 const draw=R.roadDrawUnit;
 R.roadDrawUnit=(u,dead=false)=>{
  if(dead&&u.undCorpseClaim?.kind==='consumed')return;
  if(!u.orcHeldBy&&!u.orcFlight&&!u.orcLeap)return draw(u,dead);
  const g=R.ctx,p=R.pointAt(u.lane,u.offset||0),scale=R.ROAD.h/600*R.ROAD.zoom;let x=p.x,y=p.y,zoom=1,angle=0;
  if(u.orcHeldBy){
   const holder=R.state.units.find(v=>v.id===u.orcHeldBy&&v.alive);if(!holder)return;
   const h=R.pointAt(holder.lane,holder.offset||0),pose=R.battleFigurePose(holder,R.ROAD.clock),hand=trollCarryPoint(pose),face=holder.roadFace||1;
   x=h.x+hand[0]*scale*face;y=h.y+(hand[1]+13)*scale;zoom=.55;
  }else if(u.orcFlight){const a=u.orcFlight,k=R.clamp((R.ROAD.clock-a.start)/(a.end-a.start),0,1);y-=Math.sin(k*Math.PI)*65*scale;angle=Math.sin(k*Math.PI)*.8;}
  else if(u.orcLeap){const a=u.orcLeap,k=R.clamp((R.ROAD.clock-a.start)/(a.end-a.start),0,1);y-=Math.sin(k*Math.PI)*32*scale;}
  g.save();g.translate(x,y);g.rotate(angle);g.scale(zoom,zoom);g.translate(-p.x,-p.y);try{draw(u,dead);}finally{g.restore();}
 };
 const drawFx=R.roadDrawEffects;
 R.roadDrawEffects=()=>{
  drawFx?.();const g=R.ctx,now=R.ROAD.clock,scale=R.ROAD.h/600*R.ROAD.zoom;let n=0;
  for(const e of events){
   const age=now-e.start;if(age<0||age>.6)continue;events[n++]=e;
   const a=R.pointAt(e.from,e.offset),b=R.pointAt(e.to,e.toOffset);if(Math.max(a.x,b.x)<-80||Math.min(a.x,b.x)>R.ROAD.w+80)continue;
   g.save();g.globalAlpha=Math.max(0,1-age/.6);
   if(e.kind==='lightning'){
    const dx=b.x-a.x,dy=b.y-a.y,segments=8,len=Math.hypot(dx,dy)||1;g.beginPath();g.moveTo(a.x,a.y-25*scale);
    for(let i=1;i<=segments;i++){const f=i/segments,w=i===segments?0:Math.sin(e.id*1.7+i*2.8+Math.floor(age*30))*(7*scale);g.lineTo(a.x+dx*f-dy/len*w,a.y+dy*f-25*scale+dx/len*w);}
    g.strokeStyle='#6eb5eb';g.lineWidth=4*scale;g.stroke();g.strokeStyle='#edf6ff';g.lineWidth=1.5*scale;g.stroke();
   }else if(e.kind==='sweep'){
    const angle=Math.atan2(b.y-a.y,b.x-a.x),radius=55*scale;g.strokeStyle='#e7d4a3';g.lineWidth=6*scale;g.beginPath();g.arc(a.x,a.y-14*scale,radius,angle-.655,angle+.655);g.stroke();
   }else{
    g.strokeStyle=e.kind==='consume'?'#95d77c':e.kind==='disintegrate'?'#d8bcf8':'#d7bb88';g.lineWidth=2*scale;g.beginPath();g.ellipse(b.x,b.y-10*scale,(8+age*35)*scale,(4+age*14)*scale,0,0,Math.PI*2);g.stroke();
   }g.restore();
  }events.length=n;
 };
}
