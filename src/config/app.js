export const APP = Object.freeze({
  version: '5.2.0',
  label: 'V5.2.0 · VÁLASZTÁSOK ÉS OLVASHATÓSÁG',
  title: 'Roadlords – Kampány',
  repository: 'krisztianmatekiss/Roadlords',
  musicRoot: 'https://raw.githubusercontent.com/krisztianmatekiss/roadlords-music/main/',
});
export function applyAppIdentity() {
  document.title = APP.title;
  window.__ROADLORDS_VERSION__ = APP.version;
  document.querySelectorAll('.menuVersion,.brand small').forEach(el => { el.textContent = APP.label; });
}
