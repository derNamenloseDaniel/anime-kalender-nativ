// Strichzeichen der Hauptseite (web/src/components/kalender/Zeichen.tsx): 24er-Raster, currentColor, 2 px. Eine Tabelle, eine Funktion.
import { h } from '../dom.js'

const FORMEN = {
  kalender: [['rect', { x: 3.5, y: 5, width: 17, height: 15, rx: 3 }], ['path', { d: 'M3.5 10h17M8 3v4M16 3v4' }]],
  suche: [['circle', { cx: 11, cy: 11, r: 6.5 }], ['path', { d: 'm20 20-4.2-4.2' }]],
  news: [['path', { d: 'M5 4h11a2 2 0 0 1 2 2v13a1 1 0 0 0 2 0V9' }], ['path', { d: 'M5 4a1 1 0 0 0-1 1v13a2 2 0 0 0 2 2h13' }], ['path', { d: 'M8 8h6M8 12h6M8 16h4' }]],
  saison: [['path', { d: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14' }], ['path', { d: 'M5 19l8-8' }]],
  gucken: [['path', { d: 'm12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9Z' }]],
  menue: [['path', { d: 'M4 7h16M4 12h16M4 17h16' }]],
  links: [['path', { d: 'm15 6-6 6 6 6' }]],
  rechts: [['path', { d: 'm9 6 6 6-6 6' }]],
}

export function zeichen(name, groesse = 18) {
  const attribute = { viewBox: '0 0 24 24', width: groesse, height: groesse, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }
  return h('svg', attribute, FORMEN[name].map(([form, werte]) => h(form, werte)))
}
