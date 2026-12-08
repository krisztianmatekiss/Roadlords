import {unitHasBranch} from './unit-branch.js';
// Selection only: never roll a crit/dodge or consume an opening attack here.
// Keep uncertain effects conservative; real damage still uses the combat rules.
export function incomingDamageEstimate(R, u, t, opts = {}) {
  let damage = Math.max(0, u.damage || 0) * (opts.mult || 1);
  const c = R.cityForSide(u.side), enemy = R.cityForSide(t.side);
  if (u.blessingTime > 0) damage *= 2;
  if (u.firstHitsRemaining > 0 && !u.permanentTavern) damage *= u.firstMult || 1;
  if (u.spearVolleyReady) damage *= 3.5;
  if (u.orcSpearReady&&unitHasBranch(R,u,'orc_warg','spear_rain')) damage *= 2;
  if (R.hasLeg(c, 'melee_doctrine')) damage *= u.tags.includes('melee') ? 2 : 0;
  if(u.key==='mage'&&R.hasLeg(c,'mage_triple'))damage*=.5;
  if(u.key==='archer'&&unitHasBranch(R,u,'archery','arrow_rain'))damage*=.6;
  damage *= R.longbowMult(u, t);
  if (R.orcCursePower) damage *= (1 - .25 * R.orcCursePower(u, 'curse')) * (1 + .25 * R.orcCursePower(t, 'curse'));
  if (u.damageType === 'physical') {
    if (t.key === 'knight' && unitHasBranch(R,t, 'stable', 'armored_knights')) damage *= .5;
    if (t.key === 'orc_ram') damage *= .5;
    if (t.key.startsWith('und_skeleton')) damage *= 1 - Math.min(.9, .25 + .05 * R.countNormal(enemy, 'skeleton_common_ranged_res'));
  }
  return Math.max(0, damage);
}

export function attackSourceCanResolve(R, u) {
  return !!u && (u.alive || R.roadProjectileSource === u);
}

export function installTargetBudget(R) {
  R.roadTargetCovered = (u, t) => {
    if (!u.tags.includes('ranged') || u.key === 'und_lich') return false;
    return (t.roadIncomingDamage || 0) >= Math.max(0, t.hp-(R.unitDeathFloor?.(t)||0)) + Math.max(0, t.shield || 0) + Math.max(0, t.tempShield || 0);
  };
  R.roadReleaseReservation = p => {
    if (!p.reserved) return;
    p.t.roadIncomingDamage = Math.max(0, (p.t.roadIncomingDamage || 0) - p.reserved);
    p.reserved = 0;
  };
}
