// Local steering uses the battle grid; no all-pairs pathfinding is needed.
import { roadTowerRadius } from './frontiers.js';
const gapFor = (a, b) => a.tags.includes('heavy') || b.tags.includes('heavy') || a.cat === 'cavalry' || b.cat === 'cavalry' ? 25 : 21;
const anchored = (u, clock) => u.roadAttack && clock < u.roadAttack.launch + .09;

export function installRoadMovement(R) {
  R.roadClearTowerBases=u=>{
    for(const t of R.towers){
      if(!t.alive)continue;
      const radius=roadTowerRadius(t),dx=u.lane-t.lane,dy=(u.offset||0)-(t.lateral||0);
      if(Math.abs(dx)>=radius||Math.abs(dy)>=radius)continue;
      const distance=Math.hypot(dx,dy);if(distance>=radius)continue;
      const fallback=(u.side===t.side?1:-1)*(u.side==='player'?1:-1);
      R.setBattleLane(u,t.lane+(distance>.001?dx/distance:fallback)*(radius+.01));
      u.offset=R.clamp((t.lateral||0)+(distance>.001?dy/distance:0)*(radius+.01),-R.ROAD.half,R.ROAD.half);
    }
  };
  R.roadAdvance = function advance(u, opponents, dt, structureTarget = null) {
    if (anchored(u, R.ROAD.clock) || u.stunTime > 0) return;
    const dir = u.side === 'player' ? 1 : -1;
    const speed = R.effectiveMoveSpeed(u, R.cityForSide(u.side));
    let target = structureTarget ? null : u.roadSeek;
    const linked = u.key === 'und_lich' ? new Set((u.undBeams||[]).map(b=>b.id)) : null;
    const enemies=R.ROAD.counts[u.side==='player'?1:0];
    const firstArrival=!target&&u.roadSeekEnemies===0&&enemies>0;
    if (!structureTarget && (firstArrival || target && (!target.alive || linked?.has(target.id) || !R.roadCanPursue(u, target)) || R.ROAD.clock >= (u.roadSeekAt || 0))) {
      if (target?.alive) target.roadEngaged = Math.max(0, (target.roadEngaged || 0) - 1);
      target = null;
      let best = Infinity;
      R.roadVisit(u, Math.max(340, u.range + 60), v => {
        if (linked?.has(v.id) || !R.roadCanPursue(u,v)) return;
        const dx = v.lane - u.lane, dy = (v.offset || 0) - (u.offset || 0);
        // Prefer reachable, less occupied opponents instead of piling onto one soldier.
        const score = (dx * dx + dy * dy * 1.1) * (1 + (v.roadEngaged || 0) * .45);
        if (score < best) { best = score; target = v; }
      },u.side==='player'?'enemy':'player');
      if (target) {
        if (target !== u.roadSeek) u.roadSlot = target.roadEngaged || 0;
        target.roadEngaged = (target.roadEngaged || 0) + 1;
      }
      u.roadSeek = target;
      u.roadSeekEnemies = enemies;
      u.roadSeekAt = R.ROAD.clock + .24 + u.id % 7 * .019;
    }
    let aimX, aimY;
    if (target) {
      const ranged = u.tags.includes('ranged');
      const stop = ranged ? Math.max(25, u.range * .86) : Math.max(21, u.range * .78);
      let angle = 0;
      if (!ranged && u.roadSlot > 0) {
        const sign = (u.offset || 0) === (target.offset || 0) ? (u.id % 2 ? 1 : -1) : Math.sign((u.offset || 0) - (target.offset || 0));
        angle = sign * Math.min(1.8, .65 + Math.floor((u.roadSlot - 1) / 2) * .42);
      }
      aimX = target.lane - dir * Math.cos(angle) * stop;
      aimY = (target.offset || 0) + Math.sin(angle) * stop;
    } else {
      const structure = structureTarget || R.targetStructure(u.side);
      if(!structure.capital&&Math.abs(structure.lane-u.lane)<u.range+420){
        const reach=roadTowerRadius(structure)+Math.max(21,u.range*(u.tags.includes('ranged')?.86:.78));
        // Stable personal contact points along the front arc, on either team.
        const angle=((u.id*.6180339887498949)%1-.5)*2.2;
        aimX=structure.lane-dir*Math.cos(angle)*reach;
        aimY=R.clamp((structure.lateral||0)+Math.sin(angle)*reach,-R.ROAD.half+12,R.ROAD.half-12);
      }else{
        aimX = structure.lane;
        aimY = structure.capital ? u.offset || 0 : u.roadHomeOffset ?? u.offset ?? 0;
      }
    }
    let dx = aimX - u.lane, dy = aimY - (u.offset || 0);
    const distance = Math.hypot(dx, dy);
    if (distance < .5) return;
    let vx = dx / distance, vy = dy / distance;
    let repelX = 0, repelY = R.roadFriendlyBias(u), obstacle = 0, wall = false;
    const ownPass=!!R.unitPassesEnemies?.(u),ownBastion=!!R.spearBastion?.(u);
    if(!ownPass||ownBastion)R.roadVisit(u, 43, v => {
      if(v.side!==u.side&&((ownPass||R.unitPassesEnemies?.(v))&&!ownBastion&&!R.spearBastion?.(v)))return;
      const ox = v.lane - u.lane, oy = (v.offset || 0) - (u.offset || 0);
      const d = Math.hypot(ox, oy) || .01, gap = gapFor(u, v);
      const ahead = ox * vx + oy * vy, across = Math.abs(ox * vy - oy * vx);
      if (ahead > 0 && ahead < gap + 10 && across < gap * .85) {
        obstacle = Math.max(obstacle, (1 - across / gap) * (1 - Math.max(0, ahead - gap) / 10));
        if (v.side !== u.side && (v.phalanx||R.spearBastion?.(v))) wall = true;
      }
      if (d < gap + 7) {
        const strength = Math.max(0, (gap + 7 - d) / (gap + 7));
        repelX -= ox / d * strength;
        repelY -= oy / d * strength;
      }
    },u.side==='player'?'enemy':'player');
    // Keep a personal passing side instead of sending every row to the road edge.
    if (!u.roadDetour) u.roadDetour = u.id % 2 ? 1 : -1;
    if (Math.abs(u.offset || 0) > R.ROAD.half - 28) u.roadDetour = -(Math.sign(u.offset) || 1);
    if (obstacle > .05) {
      vx *= 1 - obstacle * .7;
      vy += u.roadDetour * obstacle * .9;
    }
    // Friendly towers are solid too. Steer around their bases rather than
    // repeatedly walking into a clamp, or fighting under the tower artwork.
    for(const t of R.towers){
      if(!t.alive)continue;
      const ox=t.lane-u.lane,oy=(t.lateral||0)-(u.offset||0),radius=roadTowerRadius(t);
      if(Math.abs(ox)>radius+65||Math.abs(oy)>radius+65)continue;
      const ahead=ox*vx+oy*vy,cross=oy*vx-ox*vy;
      if(ahead<=0||ahead>radius+60||Math.abs(cross)>=radius+12)continue;
      const pressure=(1-Math.abs(cross)/(radius+12))*Math.min(1,(radius+60-ahead)/60);
      const side=Math.abs(cross)>1?-Math.sign(cross):u.roadDetour,oldX=vx,oldY=vy;
      vx=oldX*(1-.8*pressure)-oldY*side*pressure*1.4;
      vy=oldY*(1-.8*pressure)+oldX*side*pressure*1.4;
    }
    vx += repelX * .85; vy += repelY * .85;
    const magnitude = Math.hypot(vx, vy) || 1;
    const step = Math.min(speed * dt, distance);
    dx = vx / Math.max(1, magnitude) * step;
    dy = vy / Math.max(1, magnitude) * step;
    if (wall) dx = 0;
    // Sweep against enemies so a fast mover cannot step through an opposing body.
    let fraction = 1;
    const length2 = dx*dx + dy*dy;
    if (length2 > 1e-8&&!ownPass) R.roadVisit(u, Math.sqrt(length2)+28, v => {
      if (v.side === u.side||R.unitPassesEnemies?.(v)) return;
      const ox = v.lane-u.lane, oy = (v.offset||0)-(u.offset||0), gap = gapFor(u,v);
      const dot = ox*dx+oy*dy, c = ox*ox+oy*oy-gap*gap;
      if (dot <= 0) return;
      if (c < 0) {fraction = 0;return;}
      const discriminant = dot*dot-length2*c;
      if (discriminant < 0) return;
      const entry = (dot-Math.sqrt(discriminant))/length2;
      if (entry >= 0 && entry < fraction) fraction = Math.max(0,entry-.001);
    },u.side==='player'?'enemy':'player');
    dx *= fraction;dy *= fraction;
    const old = u.lane;
    R.setBattleLane(u, R.clamp(u.lane + dx, 8, R.PATH_LENGTH - 8));
    u.offset = R.clamp((u.offset || 0) + dy, -R.ROAD.half, R.ROAD.half);
    if (u.key === 'knight') u.chargeDist += Math.abs(u.lane - old);
  };

  R.roadSeparate = function separate() {
    for (let pass = 0; pass < 2; pass++) {
      R.roadReindex();
      for (const u of R.state.units) {
        if (!u.alive) continue;
        const ownPass=!!R.unitPassesEnemies?.(u),ownBastion=!!R.spearBastion?.(u);
        if((ownPass&&!ownBastion)||R.humanCharging?.(u))continue;
        R.roadVisit(u, 28, v => {
          if(v.id<=u.id||R.humanCharging?.(v))return;
          let dx=v.lane-u.lane,dy=(v.offset||0)-(u.offset||0);
          const gap=gapFor(u,v);
          if(Math.abs(dx)>=gap||Math.abs(dy)>=gap)return;
          let d=Math.hypot(dx,dy);if(d>=gap)return;
          if(v.side!==u.side&&(ownPass||R.unitPassesEnemies?.(v))&&!ownBastion&&!R.spearBastion?.(v))return;
          if (d < .001) { const angle = ((u.id * 17 + v.id * 13) % 64) / 64 * Math.PI*2; dx = Math.cos(angle); dy = Math.sin(angle); d = 1; }
          const mass = x => (anchored(x, R.ROAD.clock) ? .12 : 1) / (x.cat === 'siege' ? 2 : x.cat === 'cavalry' ? 1.5 : 1);
          const a = mass(u), b = mass(v), push = Math.min(5, gap - d) / (a + b);
          const px = dx / d * push, py = dy / d * push;
          R.setBattleLane(u, R.clamp(u.lane - px * a, 8, R.PATH_LENGTH - 8));
          R.setBattleLane(v, R.clamp(v.lane + px * b, 8, R.PATH_LENGTH - 8));
          u.offset = R.clamp((u.offset || 0) - py * a, -R.ROAD.half, R.ROAD.half);
          v.offset = R.clamp((v.offset || 0) + py * b, -R.ROAD.half, R.ROAD.half);
        },u.side==='player'?'enemy':'player');
      }
    }
  };
}
