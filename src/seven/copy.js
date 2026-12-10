import {SEVEN_BUILDINGS as D,SLOT_BALANCE as B,levelScale} from './data.js';

export function installSlotCopy(R,S){
 const fmt=v=>v.toLocaleString('hu-HU',{maximumFractionDigits:1}),pct=v=>fmt(v*100)+'%';
 S.description=(c,b)=>{
  const n=Math.max(0,b.level-1),d=D[b.type],power=S.power(c,b),effect=S.effect(b),scope=b.seal?.id==='global'?'Minden megfelelő termelő':'Szomszédos termelők';
  if(d?.unit)return `${R.UNITS[S.profile(c,b).unit].name} képzése · ${fmt(S.profile(c,b).time)} mp.`;
  if(typeof d?.economy==='string')return `+${fmt(S.producerOutput(b)[d.economy])} ${d.economy==='wood'?'fa':d.economy==='stone'?'kő':'élelem'}/mp.`;
  switch(effect){
   case'work':return `+${fmt(S.producerOutput(b).wood)} fa és +${fmt(S.producerOutput(b).stone)} kő/mp.`;
   case'hunt':return `+${fmt(S.producerOutput(b).food)} élelem/mp.`;
   case'well':return `+${fmt(S.producerOutput(b).wood)} Lélek/mp.`;
   case'warehouse':return `+${fmt(S.capacityBonus(c,b))} tároló minden nyersanyaghoz.`;
   case'house':case'crypt':return `+${fmt(S.capacityBonus(c,b))} sereghely.`;
   case'guardhouse':return `+${fmt(S.capacityBonus(c,b))} helyőrségi férőhely.`;
   case'hut':return `+${fmt(S.capacityBonus(c,b))} sereghely és helyőrségi férőhely.`;
   case'armorsmith':return `${scope}: ${fmt((30+3*n)*power)}% életerőnyi kezdőpajzs.`;
   case'tavern':return `${scope}: +${fmt((30+3*n)*power)}% sebzés, −10% támadási sebesség.`;
   case'townhall':return `${b.seal?.id==='global'?'Minden':'Szomszédos'} támogató hatása +${fmt((100+10*n)*power)}%.`;
   case'seven_brothel':return `Legendásesély +${fmt((100+5*n)*power)}%.`;
   case'library':return `${fmt(S.supportPeriod(b))} mp-enként +${fmt(power)} újrapörgetés.`;
   case'mastersguild':return `${fmt(S.supportPeriod(b))} mp-enként ${Math.floor(power)} ingyenes szint más épületeknek.`;
   case'seven_gym':{
    const {neighbors,time}=S.gymProfile(c,b);
    if(b.id==='preview')return '40 mp-enként 1 ingyenes egység egy katonai szomszédjából. Két azonos katonai szomszéddal: 20 mp.';
    return neighbors.length?`${fmt(time)} mp-enként 1 ingyenes egység ${b.seal?.id==='global'?'egy saját katonai épületből':'egy katonai szomszédjából'}.`:'Katonai szomszéd kell.';
   }
   case'seven_chancery':return `${fmt(Math.min(80,(10+n)*power))}% esély két lap elvitelére.`;
   case'guildhouse':return `+${fmt((50+5*n)*power)}% nyersanyagtermelés.`;
   case'seven_merchant':return `${fmt(10000/(levelScale(b.level)*power))} megtermelt nyersanyag után egy választás.`;
   case'builders':return `${b.seal?.id==='global'?'Minden épület':'Szomszédos épületek'} fejlesztése ${fmt(Math.min(80,(20+.8*n)*power))}%-kal olcsóbb.`;
   case'overseer':return `${scope}: +${pct((B.overseerBase+B.overseerGrowth*n)*power)} képzési sebesség. Egységeik 80% HP-val indulnak.`;
   case'arena':return `${scope}: ${pct(Math.min(1,(B.arenaBase+B.arenaGrowth*n/(n+B.arenaScale))*power))} esély elit egységre. Több Arénából a legerősebb hat.`;
   case'fortitude':return `${scope}: +${pct(B.fortitudeHp*levelScale(b.level)*power)} maximális HP, −${pct(Math.min(.9,B.fortitudeDamage*power))} sebzés.`;
   case'blood_armor':return `${scope}: maximális HP-juk ${pct((B.bloodArmorBase+B.bloodArmorGrowth*n)*power)}-át pajzsként kapják, ugyanennyi induló HP helyett. Legalább 1 HP megmarad.`;
   case'war_drums':return `${scope}: +${pct((B.drumSpeed+B.drumGrowth*n)*power)} támadási sebesség. Támadásonként maximális HP-juk ${pct(B.selfDamage)}-át elveszítik.`;
   case'relay':return `Szomszéd fejlesztésekor ${pct(Math.min(B.relayMaximum,(B.relayBase+B.relayGrowth*n)*power))} eséllyel a másik is fejlődik. Két katonai szomszéddal dupla esély.`;
   case'plague':return `${scope}: találatonként +${fmt((B.plagueBase+B.plagueGrowth*n)*power)} Méreg.`;
   case'rebirth':return `${scope}: ${pct(Math.min(B.rebirthMaximum,(B.rebirthBase+B.rebirthGrowth*n)*power))} eséllyel, 50% HP-val visszatérnek a helyőrségbe. Egységenként egyszer.`;
   case'garden':return `Saját térfeleden elesett ellenség ${pct(Math.min(B.gardenMaximum,(B.gardenBase+B.gardenGrowth*n+.02*R.countNormal(c,'garden_chance'))*power))} eséllyel feltámad. Típusát a katonai szomszédok adják; nélkülük Csontváz.`;
   case'bank':return `Percenként ${pct(Math.min(.1,(.05+.005*n)*power))} kamat; összesen legfeljebb 10%. +${fmt((B.bankCredit+B.bankCreditGrowth*n)*power)} Lélek hitelkeret, +${pct((1+.1*n)*power)} tároló.`;
   case'territory':return `+${fmt((B.territoryBase+B.territoryGrowth*n)*power)} méter saját térfél és +${pct((B.territoryAmplification+B.territoryAmplificationGrowth*n)*power)} térfélnövelés.`;
   case'portal':return `${fmt(S.portalProfile(c).duration)} mp-ig a saját térfélhatárra küldi a kivonulókat. Újratöltés: ${fmt(Math.max(B.portalMinimum,B.portalCooldown/levelScale(b.level)))} mp.`;
   case'dark_tower':{const p=S.towerProfile(c,b);return `${p.targets} sugár a saját térfélen. Sugaranként ${fmt(p.damage)} sebzés/mp; másodpercenként +${fmt(p.ramp)}. Célváltáskor újraindul.`;}
   case'mirror':{const copy=S.resolve(c,b);return copy?.copySource?`Másolja: ${D[copy.type].name}, ${copy.level}. szint. A bal szomszéd pecsétjét is átveszi.`:'A bal szomszédját másolja szinttel és pecséttel együtt. Saját további szintenként +1 másolt szint.';}
   default:return '';
  }
 };
}
