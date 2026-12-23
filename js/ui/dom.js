// Einziger Weg, DOM zu bauen: Kinder sind Knoten oder Text (Textknoten, nie HTML). Strichzeichen (svg, path, ...) bekommen den SVG-Namensraum.
const SVG = new Set(['svg', 'path', 'circle', 'rect'])

export function h(tag, attribute = {}, ...kinder) {
  const knoten = SVG.has(tag) ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag)
  for (const [name, wert] of Object.entries(attribute)) {
    if (wert !== undefined && wert !== false) knoten.setAttribute(name, wert === true ? '' : wert)
  }
  knoten.append(...kinder.flat().filter((kind) => kind != null && kind !== false && kind !== ''))
  return knoten
}
