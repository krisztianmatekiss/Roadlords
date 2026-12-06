// V4.54: construction slows expansion; training times and terrain rewards stay intact.
import { UNDEAD_CONVERGENCE } from './undead-convergence.js';
import { ARMY_TEMPO, recruitmentMultiplier } from './unit-balance.js';
export const CIVILIAN_MILITIA_INTERVAL = 56;
export const ECONOMY_BALANCE = Object.freeze({
  basicBuildingPrice: 1.25,
  advancedBuildingPrice: 1.4,
  ruinClearing: 4,
  ancientClearing: 10,
  suddenDeathAt: 20 * 60,
});
export const UNDEAD_ECONOMY = Object.freeze({
  startingSouls: UNDEAD_CONVERGENCE.startingSouls,
  abundancePerStack: .05,
  frugalReduction: .4,
  trainingBonus: .25,
  bankInterest: [.05, .06, .08, .10],
  soulDamageThreshold: 1000,
});
export const UNDEAD_REMOVED_BUILDINGS = new Set(['und_soul_burner', 'und_soul_overdrive', 'und_soul_harvester', 'und_corrupted_hatchery', 'und_bone_forge']);
export const UNDEAD_TRAINING_PRICES = Object.freeze(Object.fromEntries(Object.entries({
  und_skeleton:13,und_skeleton_archer:13,und_zombie:26,
  und_ghost:18,und_necromancer:70,und_vampire:75,und_lich:100,
}).map(([key,price])=>[key,Math.round(price*ARMY_TEMPO.trainingCost)*recruitmentMultiplier(key)])));
