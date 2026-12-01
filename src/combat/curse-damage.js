import { assetUrl } from '../assets/urls.js';
import { attackSourceCanResolve } from './target-budget.js';
export function initializeCombatCurseDamage(runtime) {
  const O = window.__ROADLORDS_ORCS__;
  runtime.applyBurn = function (u, damage, source = runtime.combatDamageContext?.source) {
    const remaining = runtime.auditBurnCopy(u).reduce((n, x) => n + x.time * x.dps, 0);
    const effect=runtime.humanBurnEffect?.(source,damage)||{damage:Math.max(0,damage),duration:4};
    u.burnParts=[{time:effect.duration,dps:(remaining+effect.damage)/effect.duration}];
    runtime.auditBurnSummary(u);
  };
  const oldStatus = runtime.updateUnitStatuses;
  runtime.updateUnitStatuses = function (u, dt) {
    if (!u?.alive) return;
    const parts = runtime.auditBurnCopy(u);
    let damage = 0;
    for (const part of parts) {
      const elapsed = Math.min(dt, part.time);
      damage += part.dps * elapsed;
      part.time -= elapsed;
    }
    u.burnParts = parts;
    runtime.auditBurnSummary(u);
    if (damage > 0) {
      const before=u.hp+(u.shield||0)+(u.tempShield||0);
      runtime.damageUnit(u, damage, 'magic');
      const now=runtime.ROAD?.clock ?? runtime.state.time;
      if(u.hp+(u.shield||0)+(u.tempShield||0)<before&&now-(u.statusBurnFlashAt??-100)>=.8)u.statusBurnFlashAt=now;
    }
    if (!u.alive) return;
    u.burnTime = 0;
    u.burnDps = 0;
    try {
      return oldStatus(u, dt);
    } finally {
      runtime.auditBurnSummary(u);
    }
  };
  const oldAttack = runtime.attackUnit;
  runtime.attackUnit = function (u, t, opts = {}) {
    if (!attackSourceCanResolve(runtime,u) || u.stunTime > 0 && runtime.roadProjectileSource !== u) return;
    return oldAttack(u, t, opts);
  };
  const oldStructure = runtime.attackStructure;
  runtime.attackStructure = function (u, t) {
    if (!attackSourceCanResolve(runtime,u) || u.stunTime > 0 && runtime.roadProjectileSource !== u) return;
    return oldStructure(u, t);
  };
  const inherit = runtime.LEGENDARY.find(x => x.id === 'orc_inherit');
  if (inherit) inherit.description = 'Halálkor a közeli szövetséges megörökli a pozitív állapotokat, a megmaradt pajzsot és támadásbónuszokat. Az időtartamok és töltetek nem indulnak újra.';
  const spread = runtime.LEGENDARY.find(x => x.id === 'orc_curse_spread');
  if (spread) spread.description = 'Átkozott ellenség halálakor az Átok a legközelebbi ellenségre száll. Erőssége és hátralévő időtartama megmarad.';
  Object.assign(window.__ROADLORDS__, {
    attackUnit: runtime.attackUnit,
    attackStructure: runtime.attackStructure,
    updateUnitStatuses: runtime.updateUnitStatuses,
    statsFor: runtime.statsFor,
    applyBurn: runtime.applyBurn
  });
  window.__ROADLORDS_AUDIT__ = {
    curseSources: runtime.auditCurseCopy,
    burnParts: runtime.auditBurnCopy
  };
}
