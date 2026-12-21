/**
 * Kategorien und vorausgewählte Videos.
 *
 * Alle Videos wurden im Dezember 2026 geprüft: vorhanden, fürs Einbetten freigegeben und
 * beim Test ohne Werbung. Bevorzugt sind öffentlich-rechtliche Kanäle (Die Maus, Der Elefant,
 * Checker): Dort lief in keinem Test Werbung.
 * Videos, die später verschwinden, überspringt der Player automatisch.
 * Im Eltern-Bereich lassen sich eigene Videos ergänzen und vorgegebene ausblenden.
 *
 * @typedef {{ id: string, title: string }} Video
 * @typedef {{ id: string, name: string, color: string, ink: string, videos: Video[] }} Category
 */

/** @type {Category[]} */
export const CATEGORIES = [
  {
    id: 'heli',
    name: 'Hubschrauber',
    color: '#2f86f6',
    ink: '#ffffff',
    videos: [
      { id: 'UNQnGgqF4E4', title: 'Christoph 15 landet mitten in München' },
      { id: 'W6bO5Iz8M6Q', title: 'Christoph Europa 1 startet im Wohngebiet' },
      { id: 'xJLgxTBN0ys', title: 'Die Maus: Rettungshubschrauber' },
      { id: 'Bqw2rumRKE4', title: 'Checker Julian: Der Helikopter-Check' },
      { id: 'YV4itCQ_w98', title: 'Die Maus: Bäume schneiden aus der Luft' },
      { id: 'ESAzvAmtJzs', title: 'Die Maus: Ein Landeplatz für Hubschrauber' },
      { id: 'VYTgB6n78F4', title: 'Die Maus: Mit dem Hubschrauber zum Windrad' },
    ],
  },
  {
    id: 'tiere',
    name: 'Tiere',
    color: '#27ae60',
    ink: '#ffffff',
    videos: [
      { id: 'jCJDQ4J-VyY', title: '35 echte Tiere und ihre Geräusche' },
      { id: 'rkcmnjk_2Zg', title: 'Der Elefant: Kuh Lena und ihre Herde' },
      { id: 'xQZDl1zyleY', title: 'Der Elefant: Wie spielen Ziegenkinder?' },
      { id: 'cPzGUBpJgXE', title: 'Der Elefant: Schafe auf der Weide' },
      { id: 'jvoP2XOBYhU', title: 'Der Elefant: Katzenbabys' },
      { id: 'mCIL3FzjPGM', title: 'Der Elefant: Mini-Shetty-Ponys' },
      { id: 'jjTY-su2GgQ', title: 'Der Elefant: Ein Hundewelpe zieht ein' },
      { id: 'UvGZfjOuMXk', title: 'Die Maus: Wie tröten Elefanten?' },
      { id: 'r46Ztn1T3sU', title: 'Die Maus: Wasserbüffel' },
    ],
  },
  {
    id: 'glocken',
    name: 'Glocken',
    color: '#7a5cf0',
    ink: '#ffffff',
    videos: [
      { id: 'jbtqJWZT_EI', title: 'Kölner Dom im verschneiten Glockenstuhl' },
      { id: 'q6Z8UX9dxHs', title: 'Kölner Dom: Der Dicke Pitter läutet' },
      { id: '2teBVvWoFSE', title: 'Kölner Dom: Die Klaraglocke läutet' },
      { id: '3PfWMQpRfd8', title: 'Die Glocken im Münchner Dom' },
      { id: 'hKe8s6IwoB4', title: 'Salem: Glocken des Münsters' },
      { id: 'nVHTl4KVMOs', title: 'Glockentest der Kirchenglocken' },
      { id: 'g58tuuHqExM', title: 'So entsteht eine Glocke: Glockengießerei Passau' },
    ],
  },
  {
    id: 'traktor',
    name: 'Traktoren',
    color: '#e5383b',
    ink: '#ffffff',
    videos: [
      { id: 'DJfknglHVlE', title: 'Moritz und die Maschinen: Weizen säen mit dem Traktor' },
      { id: '756tY5__KtI', title: 'Moritz und die Maschinen: Der Kartoffelroder' },
      { id: 'lzbA32vraq4', title: 'Moritz und die Maschinen: Der Böschungsmäher' },
      { id: 'k0mb3nrkGzc', title: 'Checker Julian: Der Traktor-Check' },
      { id: 'evZKyj7OTBg', title: 'Die Maus: Wie knotet die Strohballenpresse?' },
      { id: '1uXpB_4yDHA', title: 'John Deere Kids: Echte Traktoren mit Musik' },
      { id: 'G-vfEBLZE4s', title: 'John Deere Kids: Traktoren bei der Arbeit' },
    ],
  },
  {
    id: 'bagger',
    name: 'Bagger',
    color: '#ff8a1f',
    ink: '#1f2140',
    videos: [
      { id: 'BT85UbeOpJ0', title: 'Moritz und die Maschinen: Auf der Baustelle mit Bagger' },
      { id: 'K73OVs37CaI', title: 'Moritz und die Maschinen: Der Schaufelradbagger' },
      { id: '37K2AQZZueM', title: 'Moritz und die Maschinen: Radlader im Steinbruch' },
      { id: 'n7Z-jipEY50', title: 'Moritz und die Maschinen: Betonmischer und Betonpumpe' },
      { id: 'wrvi81-OdjI', title: 'Moritz und die Maschinen: Lastwagen mit Ladekran' },
      { id: 'tCnesWDXxMI', title: 'Die Maus: Wie steuert man einen Bagger?' },
      { id: '3EX3RVWn5Ok', title: 'John Deere Kids: Große Baumaschinen' },
    ],
  },
  {
    // „Moritz und die Maschinen“ aus „Der Elefant“ (WDR): ein Junge erklärt, wie Maschinen funktionieren.
    id: 'moritz',
    name: 'Moritz',
    color: '#d6337f',
    ink: '#ffffff',
    videos: [
      { id: 'BT85UbeOpJ0', title: 'Auf der Baustelle mit Bagger' },
      { id: 'K73OVs37CaI', title: 'Der Schaufelradbagger' },
      { id: '37K2AQZZueM', title: 'Radlader im Steinbruch' },
      { id: 'n7Z-jipEY50', title: 'Betonmischer und Betonpumpe' },
      { id: 'wrvi81-OdjI', title: 'Lastwagen mit Ladekran' },
      { id: 'ZPc9sx14KzQ', title: 'Der Müllwagen' },
      { id: 'ZWG0NsGoGFg', title: 'Bei der Feuerwehr' },
      { id: 'eWV9jjNPkqU', title: 'Der Abschleppwagen' },
      { id: 'B40SejT6NdQ', title: 'Im Rettungswagen' },
      { id: '8lb84jrHGTk', title: 'Im Wald mit der Baumfällmaschine' },
      { id: 'DJfknglHVlE', title: 'Weizen säen mit dem Traktor' },
      { id: '756tY5__KtI', title: 'Der Kartoffelroder' },
      { id: 'lzbA32vraq4', title: 'Der Böschungsmäher' },
      { id: 'dJFgx6t8V80', title: 'In der Waschstraße' },
      { id: 'taLAixdnkA4', title: 'In der Eishalle' },
      { id: 'wMlI9cU3-DU', title: 'Der Schwertransport' },
      { id: 'erVJrIxWKCw', title: 'Mit dem Binnenschiff' },
      { id: 'RK9zlAIYMhI', title: 'Die Lok 1: Wie funktioniert eine Lok?' },
      { id: 'n_XadHu7NF0', title: 'Die Lok 2: Die Lok fährt los' },
      { id: 'YD744lSlibw', title: 'Die Lok 3: Die Drehscheibe' },
      { id: 'eR4S3oMS_Ik', title: 'Die Lok 4: Auf großer Fahrt' },
      { id: 'ZiEMVXNB660', title: 'Die Lok 5: Rundfahrt mit dem Elefantenexpress' },
    ],
  },
];

export const HOLD_CHOICES = [3, 5, 10];

/**
 * unlock: wie gesicherte Knöpfe auslösen – 'triple' = dreimal schnell tippen, 'hold' = holdSeconds lang halten.
 * @type {{ unlock: 'triple' | 'hold', holdSeconds: number, afterEnd: 'next' | 'repeat' | 'stop', fullscreen: boolean }}
 */
export const DEFAULT_SETTINGS = {
  unlock: 'triple',
  holdSeconds: 5,
  afterEnd: 'next',
  fullscreen: true,
};
