import { wargSpearAttackDue } from './unit-update.js';
import { WARG_THROW_RANGE } from '../data/ranged-balance.js';

// A dead unit gets one normal attack, never an extra life. Resolve death chains
// iteratively so two armies with this card cannot overflow the call stack.
export function installOrcLastAttack(R) {
  const queue=[];let draining=false;
  function strike(dead) {
    const u={...dead,alive:true,stunTime:0,roadPending:false,roadAttack:null,orcDeathAttackUsed:true,orcDeathActor:true};
    if(u.key==='orc_warg')u.orcSpearReady=wargSpearAttackDue(R,u);
    const range=u.orcSpearReady?(R.wargThrowRange?.(u)??WARG_THROW_RANGE):u.range;
    let target=null,distance=Infinity;
    R.roadVisit(u,range,v=>{
      if(v.side===u.side||!v.alive||!R.roadCanPursue(u,v))return;
      const d=R.roadDistance(u,v);
      if(d<=range&&(d<distance||d===distance&&v.id<target.id)){target=v;distance=d;}
    },u.side==='player'?'enemy':'player');
    const resolving=R.roadResolving;
    R.roadResolving=true;
    try {
      if(target)R.roadRealAttack(u,target,{free:true,deathAttack:true});
      else {
        const structure=R.targetStructure(u.side);
        if(structure&&(structure.capital||structure.alive)&&R.roadDistance(u,structure)<=range)
          R.roadRealStructure(u,structure);
      }
    } finally {R.roadResolving=resolving;}
    if(target)R.addImpactFx?.(target.lane,target.offset||0,'slash');
  }
  const kill=R.killUnit;
  R.killUnit=(u,combat=true)=>{
    // Reflection may hit the transient attack source. It must not be counted as
    // another death or trigger the original corpse's other death effects again.
    if(u?.orcDeathActor){u.alive=false;return;}
    const eligible=!!u?.alive&&combat&&!u.orcDeathAttackUsed&&
      !(R.MP.enabled&&R.MP.role==='guest')&&R.cityForSide(u.side)?.race==='orc'&&
      R.hasLeg(R.cityForSide(u.side),'orc_death_attack');
    const out=kill(u,combat);
    if(eligible&&!u.alive){u.orcDeathAttackUsed=true;queue.push(u);}
    if(!draining&&queue.length){
      draining=true;
      try{for(let i=0;i<queue.length;i++)strike(queue[i]);}
      finally{queue.length=0;draining=false;}
    }
    return out;
  };
}
