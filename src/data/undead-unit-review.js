export const UNDEAD_REVIEW = Object.freeze({
  ghostVision:340, ghostTeleportCooldown:12, ghostInvisibility:1.5,
  hypnosisRange:100, hypnosisCooldown:14, biteCooldown:7,
  lichPulseRange:100, lichPulseCooldown:20, lichStun:2.5, lichExplosionRadius:30,
});
const legend=(id,name,unit,description)=>({id,name,unit,description,kind:'legendary',race:'undead',icon:'☠'});
export const UNDEAD_REVIEW_LEGENDS = [
  legend('skeleton_leg_melee_res','Csontvért','und_skeleton','Távolsági ellenállásuk felét közelharci ellenállásként is megkapják.'),
  legend('skeleton_leg_doom','A holtak átka','und_skeleton','A 3 Csontvázadat megölő ellenséges egység végleg Átkozott lesz.'),
  legend('ghost_leg_invisible','Eltűnő kísértet','und_ghost','Kitérés után 1,5 másodpercig láthatatlan.'),
  legend('necro_leg_random_raise','A halál szeszélye','und_necromancer','A Nekromanta által megölt egységek 50% eséllyel véletlenszerű saját élőhalottként támadnak fel.'),
  legend('necro_leg_random_summon','Túlvilági kavalkád','und_necromancer','Alapképességével véletlenszerű élőhalott egységeket idéz.'),
  legend('vampire_leg_bite','Harapás','und_vampire','Dupla sebzést okoz, és ugyanennyit gyógyul. Újratöltés: 7 mp.'),
  legend('lich_leg_endless','Örök éhség','und_lich','Halott célpontról új ellenségre ugrik a sugár, megtartva felhalmozott sebzését.'),
  legend('lich_leg_curse','Átkozott kötelék','und_lich','A sugárral összekötött ellenségek Átkozottak.'),
  legend('lich_leg_death_burst','Lélekszakadás','und_lich','A sugárral összekötött ellenség halálakor 3 méteres körben felrobban. Sebzése a sugár aktuális másodpercenkénti sebzése.'),
];
export const UNDEAD_REVIEW_ART = {
  skeleton_leg_melee_res:'skeleton_common_ranged_res',skeleton_leg_doom:'skeleton_leg_guard',
  ghost_leg_invisible:'ghost_leg_shadow_leap',necro_leg_random_raise:'necro_leg_siege',
  necro_leg_random_summon:'necro_leg_spirits',vampire_leg_bite:'vampire_leg_dual',
  lich_leg_endless:'lich_leg_greedy',lich_leg_curse:'lich_leg_shield',lich_leg_death_burst:'lich_leg_shield',
  lich_common_healing:'lich_common_respawn',
};
