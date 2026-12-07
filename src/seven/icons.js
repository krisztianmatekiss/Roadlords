const svg=body=>`<svg viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
const outline='stroke="#172b25" stroke-width="2.5" stroke-linejoin="round"';
export const UPGRADE_ICON=svg(`<path d="m9 10 8-7 12 12-8 8Z" fill="#d5e0d6" ${outline}/><path d="m20 19-13 18 5 5 15-17" fill="#bf8641" ${outline}/><path d="M34 38V19m-8 9 8-9 8 9" fill="none" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round"/>`);
export const HQ_ICONS={
 production:svg(`<path d="m24 3 4 6 7-1 1 7 6 4-4 6 1 7-7 2-4 7-7-3-7 2-3-7-7-4 4-7-1-7 7-2 4-6Z" fill="#c69a43" ${outline}/><path d="M13 25h23l-3 13H16Z" fill="#8b592f" ${outline}/><path d="M18 25V14m7 11V10m7 15V14" stroke="#ffe5a0" stroke-width="3"/><path d="m18 19-5-5m12 1-5-5m12 9 5-5" stroke="#ffe5a0" stroke-width="3"/>`),
 storage:svg(`<path d="M7 21C7 7 41 7 41 21v19H7Z" fill="#a96b35" ${outline}/><path d="M7 21h34M14 13v27m19-27v27" stroke="#edc16c" stroke-width="4"/><path d="M20 21h9v12h-9Z" fill="#f0ce84" ${outline}/><circle cx="24.5" cy="27" r="2" fill="#22362b"/>`),
 army:svg(`<path d="m9 4 19 24-5 5L4 10Zm30 0L20 28l5 5 19-23Z" fill="#dfe7db" ${outline}/><path d="m17 30-9 11m23-11 9 11" stroke="#bc7440" stroke-width="7"/><path d="m12 27 13 10m11-10L23 37" stroke="#e9c47d" stroke-width="5"/>`),
 garrison:svg(`<path d="m24 4 16 6v15c0 10-16 19-16 19S8 35 8 25V10Z" fill="#4d829e" ${outline}/><path d="M16 31V17h5v6h6v-6h5v14Z" fill="#f1d998" ${outline}/><path d="M21 31v-5h6v5" fill="#294d64"/>`),
 walls:svg(`<path d="M6 38V14h9V8h7v10h5V8h7v6h8v24Z" fill="#b9c5bb" ${outline}/><path d="M10 22h28M11 30h26M15 22v8m13-8v8" stroke="#728d82" stroke-width="2"/><path d="M24 39C5 29 18 21 24 28c6-7 19 1 0 11Z" fill="#d95f51" ${outline}/>`),
 demolish:svg(`<path d="m8 10 8-5 16 12-6 10Z" fill="#c5cfc4" ${outline}/><path d="m23 24-9 17 6 3 11-18" fill="#c28643" ${outline}/><path d="m36 9 7 7m0-7-7 7" stroke="#e5856c" stroke-width="4"/>`),
};
export const iconMedallion=(body,level=null)=>`<span class="seven-medallion">${body}${level===null?'':`<b class="seven-icon-level">${level}</b>`}</span>`;
