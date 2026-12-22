// Eine Meldungsart, die dieser Bau nicht kennt, bricht ihn nicht ab: sie wird übersprungen, gezählt und im Bau-Log benannt (kein stiller Verlust).

/** Die News ohne Meldungen unbekannter Art; Einträge ohne verbleibende Meldung entfallen. */
export function bekannteArten(news, namen) {
  const unbekannt = new Map()
  const gefiltert = []
  for (const e of news) {
    const ok = e.meldungen.filter((m) => Object.hasOwn(namen, m.art) || !unbekannt.set(m.art, (unbekannt.get(m.art) ?? 0) + 1))
    if (ok.length) gefiltert.push(ok.length === e.meldungen.length ? e : { ...e, meldungen: ok })
  }
  for (const [art, zahl] of unbekannt) console.warn(`news: unbekannte Art "${art}" übersprungen (${zahl} Meldungen) – Satz in tools/verdichten/news-text.js ergänzen`)
  return gefiltert
}
