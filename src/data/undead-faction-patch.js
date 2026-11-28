export const UNDEAD_FACTION_PATCH = Object.freeze({ghostDodge:.25,lichBurstAfter:10,areaRadius:30,curseDuration:5});
export const UNDEAD_FACTION_UPGRADES = [
 {id:'vampire_leg_home_return',name:'A sír visszahív',scope:'Vámpír',description:'A saját térfélen eleső Vámpír 50% eséllyel újraéled 50% életerővel.'},
 {id:'vampire_leg_hunt_march',name:'Vérszagra',scope:'Vámpír',description:'A Vámpír +100% mozgási sebességet kap, amíg nem támad.'},
 {id:'lich_leg_corpse_burst',name:'Lélekroppantás',scope:'Lich',description:'10 mp folyamatos támadás után a célpont meghal. Megmaradt HP-jával megegyező sebzést okoz 3 m sugarú körben.'},
 {id:'lich_leg_far_reach',name:'Távoli sorvasztás',scope:'Lich',description:'A Lichek hatótávja +50%.'},
 {id:'necro_leg_zombie',name:'Rothadó kíséret',scope:'Nekromanta',repeatable:true,description:'A Nekromanta minden idézéskor +1 Zombit is idéz.'},
 {id:'necro_leg_war_caster',name:'Harci nekromancia',scope:'Nekromanta',description:'Nekromanta: +200% sebzés, +100% támadási sebesség, +100% idézési idő.'},
 {id:'necro_leg_cursed_blast',name:'Átokrobbanás',scope:'Nekromanta',description:'A Nekromanta támadása 3 m sugarú területen sebez, és 5 mp-re megátkozza az eltaláltakat.'},
 {id:'zombie_leg_cursed_flesh',name:'Átkozott hús',scope:'Zombi',description:'A Zombit eltaláló ellenségek 5 mp-re Átkozottak lesznek.'},
 {id:'und_garden_colony',name:'Holtak ligete',scope:'Általános',requires:'garden',description:'A Holtak kertje elveszíti az egyedi megjelölést. Fenntartása 10×. Feltámasztási esélyeik összeadódnak.'},
].map(d=>({...d,kind:'legendary',race:'undead',icon:'☠'}));
export const UNDEAD_PATCH_ART = {
 vampire_leg_home_return:'vampire_leg_shield',vampire_leg_hunt_march:'vampire_leg_night_predator',
 lich_leg_corpse_burst:'lich_leg_shield',lich_leg_far_reach:'lich_leg_greedy',
 necro_leg_zombie:'necro_leg_siege',necro_leg_war_caster:'necro_leg_spirits',necro_leg_cursed_blast:'necro_leg_quickening',
 zombie_leg_cursed_flesh:'zombie_leg_retribution',und_garden_colony:'garden_chance',
};
