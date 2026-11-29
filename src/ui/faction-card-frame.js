import { assetUrl } from '../assets/urls.js';
import { cardImageSource, cardArtReady } from '../assets/card-loading.js';

// Distinct paintings share measured panel bounds, keeping live copy aligned.
export const cardRarityPanels = '<svg class="cardRarityPanels" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true"><rect class="rarityTitlePanel" x="11" y="2.8" width="78" height="10.3" rx=".5"/><rect class="rarityDescriptionPanel" x="6.5" y="92.7" width="87" height="46.4" rx=".8"/><rect class="rarityFooterPanel" x="9" y="141.1" width="82" height="6.2" rx=".5"/></svg>';

export function factionCardFrame(race, eager = false) {
  if (!['orc','undead'].includes(race)) return '';
  return `<span class="factionCardFrame" data-frame-art="${race}" aria-hidden="true"><img class="factionFrameImage" ${cardImageSource(assetUrl(`cards/frames/${race}.png`))} alt="" loading="${eager||cardArtReady()?'eager':'lazy'}" decoding="async" draggable="false">${cardRarityPanels}<svg class="legendaryFrameTrim" viewBox="0 0 100 150" preserveAspectRatio="none"><path class="legendaryRim" d="M12 1.5H88L98 11V139L88 148.5H12L2 139V11ZM10 14V136M90 14V136M14 61H86M14 140H86"/><path class="legendaryCarving" d="m2 11 9-9 1 9-4 5Zm96 0-9-9-1 9 4 5ZM2 139l9 9 1-9-4-5Zm96 0-9 9-1-9 4-5ZM45 1.5l5 5 5-5-5 2Z"/><path class="legendaryGem" d="m4 21 3 5-3 5-2-5Zm92 0-3 5 3 5 2-5ZM4 119l3 5-3 5-2-5Zm92 0-3 5 3 5 2-5Z"/></svg><svg class="factionFrameAccent" viewBox="0 0 100 150" preserveAspectRatio="none"><path d="M9 90H91"/></svg></span>`;
}
