// Screen-culled decorations only; combat never depends on render frequency.
export function installHumanSpellEffects(R){
  const old=R.roadDrawEffects;
  R.roadDrawEffects=()=>{
    old?.();const g=R.ctx,now=R.ROAD.clock,scale=R.ROAD.h/600*R.ROAD.zoom;
    for(const u of R.state.units){
      if(!u.alive)continue;const p=R.pointAt(u.lane,u.offset||0);
      if(p.x< -150||p.x>R.ROAD.w+150)continue;
      if(u.humanCharge){
        const dir=u.side==='player'?1:-1;g.save();g.strokeStyle='#e6e2c6b0';g.lineWidth=1.5*scale;
        for(let i=0;i<3;i++){const y=p.y-(10+i*10)*scale,x=p.x-dir*(18+Math.sin(now*12+i)*4)*scale;g.beginPath();g.moveTo(x,y);g.lineTo(x-dir*(22+i*5)*scale,y);g.stroke();}g.restore();
      }
      if(u.humanAuraUntil>now){
        g.save();g.strokeStyle='#ffa53b';g.lineWidth=2*scale;g.globalAlpha=.6+.2*Math.sin(now*5);g.beginPath();g.ellipse(p.x,p.y-2*scale,16*scale,5*scale,0,0,Math.PI*2);g.stroke();
        for(let i=0;i<4;i++){const phase=(now*1.5+i*.25)%1,x=p.x+Math.cos(i*Math.PI/2+now)*12*scale,y=p.y-phase*22*scale;g.fillStyle=i%2?'#ffcd6d':'#f67d32';g.fillRect(x,y,2*scale,(3+phase*3)*scale);}g.restore();
      }
      if(u.humanFlameUntil>now&&u.stunTime<=0){
        const wx=u.humanFlameLane-u.lane,wy=u.humanFlameOffset-(u.offset||0),distance=Math.hypot(wx,wy)||1,reach=u.humanFlameRange||u.range||120;
        const nx=wx/distance,ny=wy/distance,endLane=u.lane+nx*reach,endOffset=(u.offset||0)+ny*reach,halfWidth=10+reach*.35;
        const end=R.pointAt(endLane,endOffset),left=R.pointAt(endLane-ny*halfWidth,endOffset+nx*halfWidth),right=R.pointAt(endLane+ny*halfWidth,endOffset-nx*halfWidth);
        const face=wx>=0?1:-1,tip=R.casterFlamePoint?.()||[40,-38],x=p.x+tip[0]*scale*face,y=p.y+tip[1]*scale,endX=end.x,endY=end.y-12*scale,wave=Math.sin(now*23)*2*scale;
        left.y-=12*scale;right.y-=12*scale;
        g.save();g.globalAlpha=.68;const fill=g.createLinearGradient(x,y,endX,endY);fill.addColorStop(0,'#fff0aa');fill.addColorStop(.3,'#ffb13b');fill.addColorStop(1,'#e9512590');g.fillStyle=fill;
        g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+left.x)/2,(y+left.y)/2+wave,left.x,left.y);g.lineTo(right.x,right.y);g.quadraticCurveTo((x+right.x)/2,(y+right.y)/2-wave,x,y);g.fill();
        g.strokeStyle='#ffe2a0';g.lineWidth=3*scale;g.beginPath();g.moveTo(x,y);g.lineTo(endX,endY);g.stroke();g.restore();
      }
    }
  };
  const pose=R.battleFigurePose;
  R.battleFigurePose=(u,clock,dead=false)=>{const p=pose(u,clock,dead);return !dead&&u.key==='mage'&&u.humanFlameUntil>clock?{...p,flame:true}:p;};
}
