// Shared values for combat, previews and rarity editions.
export const ORC_PATCH = Object.freeze({berserkerDepth:.5,killChance:.05,killDamage:.01,openingBleed:10,lastStandHp:.10,warriorHpDamage:.01});
export const ORC_PATCH_LEGENDS = [
 {id:'orc_death_attack',name:'Búcsúcsapás',scope:'Általános',description:'Egységeid harci haláluk pillanatában még 1 ingyenes támadást hajtanak végre.'},
 {id:'orc_bers_abyss',name:'Határtalan düh',scope:'Dühöngő',repeatable:true,description:'A Dühöngők −50% Max HP-ig életben maradnak.'},
 {id:'orc_kill_glory',name:'Vérrel szerzett erő',scope:'Általános',repeatable:true,description:'Ellenség halálakor 5% eséllyel minden egységed tartósan +1% sebzést kap.'},
 {id:'orc_opening_bleed',name:'Véres nyitány',scope:'Általános',description:'Minden egységed első sikeres találata 10 Vérzést okoz.'},
 {id:'orc_last_stand',name:'Utolsó lehelet',scope:'Általános',description:'A 10% életerő alatti egységeid dupla sebzést okoznak.'},
 {id:'orc_warrior_vitality',name:'Életerőből erő',scope:'Ork Harcos',description:'A Harcos sebzése maximális életerejének 1%-ával nő.'},
].map(d=>({...d,kind:'legendary',race:'orc',icon:'⚔'}));
export const orcLegendStacks=(c,id)=>Math.max(Number(c?.legendaryStacks?.[id])||0,c?.legends?.has(id)?1:0);
export const orcKillChance=c=>{const n=orcLegendStacks(c,'orc_kill_glory');return n?Math.min(1,ORC_PATCH.killChance+(n-1)*.01):0;};
export const unitDeathFloor=(c,u,maxHp=u.maxHp)=>u.key==='orc_berserker'&&c?.race==='orc'?-ORC_PATCH.berserkerDepth*orcLegendStacks(c,'orc_bers_abyss')*maxHp:0;

export const ORC_PATCH_ART={orc_death_attack:'orc_veteran_kills',orc_bers_abyss:'orc_bers_rage',orc_kill_glory:'orc_veteran_kills',orc_opening_bleed:'orc_gob_blood',orc_last_stand:'orc_last_blood',orc_warrior_vitality:'orc_horde_heart'};
