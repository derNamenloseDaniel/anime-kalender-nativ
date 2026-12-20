// Die Hauptnavigation (Kalender, Suche, News, Saison, Was gucken?) und die Adressen von Woche und Monat: eine Stelle für Namen, Zeichen, Adressen und aria-current.
import { h } from '../dom.js'
import { zeichen } from './zeichen.js'
import { hashFuerOrt } from '../../zustand/router.js'
import { ORTE, schluesselBeider } from '../../logik/ort.js'

const BEREICHE = [['kalender', 'Kalender'], ['suche', 'Suche'], ['news', 'News'], ['saison', 'Saison'], ['gucken', 'Was gucken?']]

/** Woche und Monat zeigen denselben Zeitpunkt wie die gerade gezeigte Ansicht (aus den Ansichten ohne Zeit: heute); die übrigen beginnen leer. */
export function ziele({ ort, heute }) {
  const beide = ORTE[ort.art] ? schluesselBeider(ort, heute) : { woche: ORTE.woche.von(heute), monat: ORTE.monat.von(heute) }
  const leer = (art) => hashFuerOrt({ art, schluessel: '' })
  return {
    woche: hashFuerOrt({ art: 'woche', schluessel: beide.woche }),
    monat: hashFuerOrt({ art: 'monat', schluessel: beide.monat }),
    suche: leer('suche'),
    news: leer('news'),
    saison: leer('saison'),
    gucken: leer('gucken'),
  }
}

/** "Kalender" behält die gerade gezeigte Ansicht (Monat bleibt Monat). */
export function hauptnav(zustand) {
  const adressen = ziele(zustand)
  const art = zustand.ort.art
  const link = ([bereich, name]) => {
    const aktiv = bereich === 'kalender' ? ORTE[art] : bereich === art
    const ziel = bereich === 'kalender' ? adressen[art === 'monat' ? 'monat' : 'woche'] : adressen[bereich]
    return h('a', { href: ziel, 'aria-current': aktiv ? 'page' : undefined }, zeichen(bereich, 18), h('span', {}, name))
  }
  return BEREICHE.map(link)
}
