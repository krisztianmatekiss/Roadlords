import { fitCardText } from './card-text-fit.js';

const crest=body=>`<svg viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
export const CODEX_RACES=[
 ['human','Emberek',crest('<path d="M24 5 39 11v14c0 9-15 17-15 17S9 34 9 25V11Z" fill="#326994"/><path d="M17 29V18a7 7 0 0 1 14 0v11l-7 5Z" fill="#eee2b9"/><path d="M16 20h16M24 15v14m-7-5h14" fill="none" stroke="#26352d" stroke-width="3"/>')],
 ['orc','Orkok',crest('<path d="m9 12 8 3 7-6 7 6 8-3-2 19-13 11-13-11Z" fill="#8b4734"/><path d="m15 25 3-5 6 2 6-2 3 5-3 10H18Z" fill="#b8bf78"/><path d="m15 28 7 6-4-13m15 7-7 6 4-13" fill="#fff0cd"/><path d="m19 17 3 2m7-2-3 2" stroke="#f5c468" stroke-width="3"/>')],
 ['undead','Élőhalottak',crest('<path d="M24 5C8 5 8 24 14 29l1 9h18l1-9c6-5 6-24-10-24Z" fill="#d8dec6"/><path d="m15 18 7 2-2 7-6-2m19-7-7 2 2 7 6-2m-10 1-3 6h6Z" fill="#4d655d"/><path d="M20 34v6m8-6v6" stroke="#4d655d" stroke-width="2"/>')],
];

// A separate fixed preview never changes grid geometry. Its controls delegate
// to the source card, so there is only one selected level/rarity per entry.
export function installCodexScreen(panel,grid){
 const preview=document.createElement('aside');preview.id='codexCardPreview';preview.hidden=true;preview.setAttribute('aria-label','Nagyított kártya');document.body.append(preview);
 const attrs=['data-codex-building','data-codex-upgrade','data-codex-unit'];
 let current=null,key=null,closeTimer=0;
 const identify=card=>attrs.find(a=>card.hasAttribute(a));
 function hide(){clearTimeout(closeTimer);preview.hidden=true;current=null;key=null;}
 function position(){
  if(!current?.isConnected||!panel.classList.contains('show'))return hide();
  const rect=current.getBoundingClientRect(),width=Math.min(350,innerWidth-24,(innerHeight-110)/1.5);
  preview.style.width=width+'px';
  const right=rect.right+10,left=right+width<=innerWidth-12?right:Math.max(12,rect.left-width-10);
  const height=preview.getBoundingClientRect().height;
  preview.style.left=left+'px';preview.style.top=Math.max(12,Math.min(rect.top,innerHeight-height-12))+'px';
 }
 function show(card){
  if(!card||!identify(card))return;
  clearTimeout(closeTimer);current=card;const attr=identify(card);key=[attr,card.getAttribute(attr)];
  const clone=card.cloneNode(true);for(const a of attrs)clone.removeAttribute(a);
  clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  preview.replaceChildren(clone);preview.hidden=false;position();fitCardText(clone.querySelector('.cardFace'));position();
 }
 const leave=event=>{
  if(current?.contains(event.relatedTarget)||preview.contains(event.relatedTarget))return;
  clearTimeout(closeTimer);closeTimer=setTimeout(hide,100);
 };
 grid.addEventListener('pointerover',event=>{const card=event.target.closest('.rlCodexCard');if(card!==current)show(card);});
 grid.addEventListener('pointerout',leave);
 grid.addEventListener('focusout',leave);
 grid.addEventListener('focusin',event=>show(event.target.closest('.rlCodexCard')));
 grid.addEventListener('click',event=>{if(event.pointerType==='touch')show(event.target.closest('.rlCodexCard'));});
 preview.addEventListener('pointerenter',()=>clearTimeout(closeTimer));preview.addEventListener('pointerleave',leave);preview.addEventListener('focusout',leave);
 preview.addEventListener('click',event=>{
  const button=event.target.closest('[data-codex-level],[data-codex-rarity]');if(!button||!current)return;
  const attr=button.hasAttribute('data-codex-rarity')?'data-codex-rarity':'data-codex-level';
  const source=[...current.querySelectorAll('button')].find(b=>b.getAttribute(attr)===button.getAttribute(attr)&&b.dataset.codexBranch===button.dataset.codexBranch);
  source?.click();
 });
 new MutationObserver(()=>{
  if(!key)return;
  const source=[...grid.querySelectorAll('.rlCodexCard')].find(card=>card.getAttribute(key[0])===key[1]);
  if(source&&(source.matches(':hover,:focus-within')||preview.matches(':hover,:focus-within')))show(source);else hide();
 }).observe(grid,{childList:true});
 new MutationObserver(()=>{if(!panel.classList.contains('show'))hide();}).observe(panel,{attributes:true,attributeFilter:['class']});
 grid.addEventListener('scroll',hide,{passive:true});window.addEventListener('resize',hide);
 document.addEventListener('keydown',event=>{if(event.key==='Escape')hide();});
}
