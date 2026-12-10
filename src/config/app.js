export const APP = Object.freeze({
  version: '5.3.0',
  label: 'V5.3.0 · KISEBB LÉPÉSEK · TISZTÁBB GAZDASÁG',
  title: 'Roadlords – Kampány',
  repository: 'krisztianmatekiss/Roadlords',
  musicRoot: 'https://raw.githubusercontent.com/krisztianmatekiss/roadlords-music/main/',
});
export function applyAppIdentity() {
  document.title = APP.title;
  window.__ROADLORDS_VERSION__ = APP.version;
  document.querySelectorAll('.menuVersion,.brand small').forEach(el => { el.textContent = APP.label; });
}
