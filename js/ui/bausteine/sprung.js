// Datum-Sprung: das Feld kennt nur Tage mit Daten (Montag der ersten bis Sonntag der letzten Woche); ui/aktionen.js springt in der gerade gezeigten Ansicht.
import { h } from '../dom.js'
import { montagDerWoche, addiereTage } from '../../logik/zeit.js'

export function sprung({ ort, stand }, klasse) {
  const grenzen = stand ? { min: montagDerWoche(stand.von), max: addiereTage(montagDerWoche(stand.bis), 6) } : {}
  return h(
    'form',
    { class: `sprung ${klasse}`, 'data-absenden': 'sprung', 'data-art': ort.art },
    h('label', {}, 'Datum', h('input', { name: 'datum', type: 'date', required: true, ...grenzen })),
    h('button', { type: 'submit', class: 'schalter' }, 'Gehen'),
  )
}
