// Shared retirement policy: choices, saved campaigns and combat agree on IDs.
export const RETIRED_UPGRADES = new Set([
  'orc_trojan','stockpile_production','archer_close_combat','long_training','castle_defenders',
  'phalanx','spear_pierce','bloodlust','orc_siege_damage','orc_lifesteal',
  'orc_glutton','orc_veteran_kills','und_army_leech','und_compact_wells',
  'und_garden_colony','und_rise_archer','lich_leg_corpse_burst','lich_common_growth',
]);
export const MERGED_UPGRADES = {
  orc_glutton:'orc_death_attack',orc_veteran_kills:'orc_death_attack',
  und_rise_archer:'und_rise_skeleton',
};
export const CURSE = Object.freeze({base:.25,perStack:.04,maximum:.60,duration:4,spreadRange:100,spreadStun:.5});
export const shamanCurseStrength = stacks => Math.min(CURSE.maximum,CURSE.base+CURSE.perStack*stacks);
