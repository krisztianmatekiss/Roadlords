import {SEVEN_BUILDINGS as D,starterBuildings,levelValue} from './data.js';

export function installSlotCampaign(R,S,C){
 const encounter=C.encounter;
 C.encounter=()=>{
  const e=encounter();e.legendaries=e.legendaries.filter(id=>R.upgradeCatalog.definition(id,'legendary'));
  if(C.run.stage>0&&!e.legendaries.length)e.legendaries=[e.race==='human'?'full_garrison_economy':e.race==='orc'?'orc_revenge':'und_elite_birth'];
  return e;
 };
 C.startingCity=c=>{
  const keep=C.run.starters.keep?.level||1;
  for(const key of Object.keys(c.seven.hq))c.seven.hq[key]=keep;
  for(const [id,entry]of Object.entries(C.run.starters)){
   if(id==='keep'||!D[id])continue;
   let b=c.buildings.find(b=>b.type===id);
   if(!b){const at=c.seven.slots.findIndex(id=>!id);if(at<0)continue;b=S.insert(c,id,at);}
   b.level=entry.level;b.credit=levelValue(id,b.level);
   if(entry.seal){const branch=R.V4_BRANCHES[id]?.find(d=>d.id===entry.seal);if(branch)b.seal={id:id+':'+branch.id,target:id,branch:branch.id,name:branch.name,description:branch.description};}
  }
  S.recompute(c,false);
 };
 C.startBattle=async()=>{
  if(C.loading||!C.run||!['ready','battle','defeated'].includes(C.run.status)||R.MP.enabled&&R.MP.started)return false;
  C.loading=true;C.view.render();const e=C.encounter();
  try{
   if(!await S.start('practice',{left:C.run.race,right:e.race,campaign:true}))return false;
   C.active=true;C.battleCards=[];C.run.status='battle';C.startingCity(R.P);
   const put=(type,level,branch=null)=>{
    let b=R.E.buildings.find(b=>b.type===type);if(!b)b=S.insert(R.E,type,R.E.seven.slots.findIndex(id=>!id));
    b.level=level;b.credit=levelValue(type,level);
    if(branch){const d=R.V4_BRANCHES[type]?.find(d=>d.id===branch);if(d)b.seal={id:type+':'+d.id,target:type,branch:d.id,name:d.name,description:d.description};}
   };
   if(e.boss){for(const key of Object.keys(R.E.seven.hq))R.E.seven.hq[key]=3;put('und_well',4);}
   if(e.level)put(e.building,e.level,e.branch);
   R.E.seven.ai={seed:e.seed,next:0,arrange:0};S.recompute(R.E,false);
   C.applyPermanent(R.P,C.run.permanent);C.applyPermanent(R.E,e.legendaries.map(id=>({id,kind:'legendary',count:1})));
   for(const c of [R.P,R.E]){R.matchStatistics.reset(c);S.recompute(c,false);}
   C.save();C.view.hide();R.state.running=true;R.$('#pauseBtn').classList.remove('on');S.changed();return true;
  }catch(error){C.message='A harc előkészítése nem sikerült. Próbáld újra.';R.state.running=false;console.error(error);return false;}
  finally{C.loading=false;if(C.view.visible())C.view.render();}
 };
}
