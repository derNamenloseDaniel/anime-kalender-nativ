// Überschrift des Kalenders (Spanne, Zählung); am Handy darunter der Datum-Sprung. Blättern und "heute" stehen in der Werkzeugleiste.
import { h } from '../dom.js'
import { sprung } from './sprung.js'
import { ORTE } from '../../logik/ort.js'

export function zeitkopf(zustand) {
  const { ort } = zustand
  const art = ORTE[ort.art]
  const unter = art.unter(ort.schluessel)
  return h('div', { class: 'zeitkopf' }, h('div', { class: 'spanne' }, h('h2', {}, art.titel(ort.schluessel)), unter && h('p', {}, unter)), sprung(zustand, 'sprung-handy'))
}
