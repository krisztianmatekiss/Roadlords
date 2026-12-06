import { UNDEAD_REVIEW_ART } from '../data/undead-unit-review.js';
import { ORC_PATCH_ART } from '../data/orc-patch.js';
import { UNDEAD_PATCH_ART } from '../data/undead-faction-patch.js';
import { cardImageSource } from '../assets/card-loading.js';
import manifest from '../data/upgrade-art-manifest.json';
import { assetUrl } from '../assets/urls.js';

// Reuse existing illustrations for cards without dedicated art.
const sceneFor = id => manifest.scenes[UNDEAD_REVIEW_ART[id]||UNDEAD_PATCH_ART[id]||ORC_PATCH_ART[id]||({und_elite_birth:'und_first_guard',und_territory:'und_home_march',
  'human-legendary:sword_coordination':'human-legendary:sword_whirlwind',necro_leg_death_watch:'necro_leg_quickening'})[id]||id];

export const commonFrameUrl = race => assetUrl(race==='human' ? manifest.sources['human-frame'].file : race==='orc' ? 'cards/orc/upgrades/orc_as.webp' : manifest.sources['common-frame'].file);
export function upgradeScene(R, id, kind, race) {
  const humanBuilding=race==='human'&&['building','building_upgrade','building_branch'].includes(kind);
  const undeadBuilding=race==='undead'&&['building','building_upgrade','building_branch'].includes(kind);
  const sceneId=undeadBuilding?`undead-building:${id}`:race==='human'?`human-${humanBuilding?'building':kind}:${id}`:id;
  const scene=sceneFor(sceneId);
  if (scene && (race==='human' || undeadBuilding || kind!=='building' && kind!=='unit')) {
    const source=manifest.sources[scene.source],w=source.width/source.columns,h=source.height/source.rows;
    // A nested SVG viewport selects a tile without modifying the generated original.
    const [x,y,viewWidth,viewHeight]=scene.rect || [(scene.index%source.columns)*w,Math.floor(scene.index/source.columns)*h,w,h];
    return `<svg class="cardScene" data-upgrade-art="${sceneId}" viewBox="${x} ${y} ${viewWidth} ${viewHeight}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image ${cardImageSource(assetUrl(source.file),'href')} width="${source.width}" height="${source.height}"/></svg>`;
  }
  const key=kind==='unit'?id:race==='undead'&&kind==='normal'?R.PICK_UNIT_IMAGES[id]:null;
  return key ? `<span class="cardScene unitCardScene" data-unit-art="${key}">${R.unitImageTag(key,'cardPortraitArt')}</span>` : '';
}
export const hasUpgradeScene = id => !!sceneFor(id);
