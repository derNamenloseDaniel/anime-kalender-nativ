// Pillenleiste unten (wie die Werkzeugleiste der Hauptseite): Favoriten-Filter, Woche/Monat (am Handy nur der Knopf zur anderen Ansicht), "‹ heute ›"; am Rechner dazu der Datum-Sprung.
import { h } from '../dom.js'
import { zeichen } from './zeichen.js'
import { sprung } from './sprung.js'
import { ziele } from './ansichten.js'
import { schalter } from './schalter.js'
import { hashFuerOrt } from '../../zustand/router.js'
import { imBereich, ORTE } from '../../logik/ort.js'

function pfeil({ art, schluessel, richtung, stand }) {
  const ziel = { art, schluessel: ORTE[art].verschiebe(schluessel, richtung) }
  const { zurueck, vor } = ORTE[art].texte
  // Mit data-fokus bleibt der Fokus beim Blättern auf dem Pfeil; am Datenrand nimmt ihn der gesperrte Pfeil (tabindex -1).
  const attribute = { class: 'kreis', 'aria-label': richtung < 0 ? zurueck : vor, 'data-fokus': richtung < 0 ? 'blaettern-zurueck' : 'blaettern-vor' }
  const symbol = zeichen(richtung < 0 ? 'links' : 'rechts')
  return imBereich(ziel, stand) ? h('a', { ...attribute, href: hashFuerOrt(ziel) }, symbol) : h('span', { ...attribute, role: 'link', tabindex: '-1', 'aria-disabled': 'true' }, symbol)
}

/** Heute im Bild: ruhig und gesperrt; sonst getönt mit Pfeil in Richtung heute (wie GETOENT der Hauptseite). */
function heuteMitte({ ort, heute }) {
  const hier = ort.schluessel === ORTE[ort.art].von(heute)
  const vor = !hier && ort.schluessel > ORTE[ort.art].von(heute) ? '‹' : ''
  const nach = !hier && !vor ? '›' : ''
  const text = [vor && h('span', { 'aria-hidden': 'true' }, vor), 'heute', nach && h('span', { 'aria-hidden': 'true' }, nach)]
  const name = `heute: ${hier ? ORTE[ort.art].texte.heute : vor ? 'zurück zum heutigen Tag' : 'vor zum heutigen Tag'}`
  if (hier) return h('span', { class: 'mitte hier', 'aria-current': 'date', 'aria-label': name }, text)
  return h('a', { class: 'mitte', href: `#/${ort.art}`, 'aria-label': name }, text)
}

export function werkzeugleiste(zustand) {
  const { ort, merk } = zustand
  const adressen = ziele(zustand)
  const segment = (art) => h('a', { class: 'pille', href: adressen[art], 'aria-current': art === ort.art ? 'page' : undefined, 'aria-label': ORTE[art].name }, ORTE[art].name)
  const blaettern = h('div', { class: 'heute-pille', role: 'group', 'aria-label': 'Zeitraum' }, pfeil({ ...ort, richtung: -1, stand: zustand.stand }), heuteMitte(zustand), pfeil({ ...ort, richtung: 1, stand: zustand.stand }))
  return h(
    'div',
    { class: 'werkzeug', role: 'toolbar', 'aria-label': 'Kalender' },
    schalter({ text: '★ Favoriten', name: 'Nur Favoriten zeigen', an: merk.nurFavoriten, aktion: 'nur-favoriten', fokus: 'nur-favoriten', klasse: 'pille' }),
    h('div', { class: 'segmente', role: 'group', 'aria-label': 'Ansicht' }, segment('woche'), segment('monat')),
    blaettern,
    sprung(zustand, 'sprung-rechner'),
  )
}
