// Der Kopf der Hülle (index.html) bleibt stehen; hier wird nur die Hauptnavigation und das Merkmal data-art nachgeführt, wenn sich die Ansicht ändert.
import { hauptnav } from './bausteine/ansichten.js'

export function erzeugeKopf({ kopf, store }) {
  const nav = kopf.querySelector('nav')
  let zuletzt = null
  return function zeichneKopf(zustand) {
    if (!zustand.ort || (zuletzt?.ort === zustand.ort && zuletzt.heute === zustand.heute)) return
    zuletzt = zustand
    kopf.dataset.art = zustand.ort.art
    nav.replaceChildren(...hauptnav(zustand))
  }
}
