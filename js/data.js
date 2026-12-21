/**
 * Katalog aller fertigen Kategorien mit ausgewählten Videos.
 *
 * Die ersten fünf sind beim ersten Start zu sehen, die anderen lassen sich im Eltern-Bereich
 * mit einem Tipp hinzufügen. Jedes Video steht nur in einer Kategorie.
 *
 * Alle Videos wurden im Dezember 2026 geprüft: vorhanden, fürs Einbetten freigegeben und
 * beim Test ohne Werbung. Bevorzugt sind öffentlich-rechtliche Kanäle (Die Maus, Der Elefant,
 * Checker): Dort lief in keinem Test Werbung.
 * Videos, die später verschwinden, überspringt der Player automatisch.
 *
 * @typedef {{ id: string, title: string }} Video
 * @typedef {{
 *   id: string, name: string, color: string, ink: string,
 *   art: string, keywords?: string[], videos: Video[], custom?: boolean,
 * }} Category
 */

const DARK = '#1f2140';
const WHITE = '#ffffff';

/** @type {Category[]} */
export const CATALOG = [
  {
    id: 'heli',
    name: 'Hubschrauber',
    color: '#2f86f6',
    ink: WHITE,
    art: 'heli',
    keywords: ['hubschrauber', 'helikopter', 'heli', 'christoph', 'rettungshubschrauber'],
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
    ink: WHITE,
    art: 'tiere',
    keywords: ['tier', 'bauernhof', 'kuh', 'kühe', 'schaf', 'ziege', 'pferd', 'pony', 'hund', 'katze', 'zoo', 'elefant', 'huhn', 'ente'],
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
    ink: WHITE,
    art: 'glocken',
    keywords: ['glocke', 'glockenturm', 'kirche', 'kirchturm', 'dom', 'läuten', 'geläut'],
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
    ink: WHITE,
    art: 'traktor',
    keywords: ['traktor', 'trecker', 'bulldog', 'landwirt', 'bauer', 'mähdrescher', 'ernte', 'feld', 'wald'],
    videos: [
      { id: 'DJfknglHVlE', title: 'Moritz und die Maschinen: Weizen säen mit dem Traktor' },
      { id: '756tY5__KtI', title: 'Moritz und die Maschinen: Der Kartoffelroder' },
      { id: 'lzbA32vraq4', title: 'Moritz und die Maschinen: Der Böschungsmäher' },
      { id: '8lb84jrHGTk', title: 'Moritz und die Maschinen: Im Wald mit der Baumfällmaschine' },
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
    ink: DARK,
    art: 'bagger',
    keywords: ['bagger', 'baustelle', 'baumaschine', 'radlader', 'kran', 'betonmischer', 'bulldozer', 'kipper', 'maschine'],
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
    id: 'feuerwehr',
    name: 'Feuerwehr',
    color: '#ffbe0b',
    ink: DARK,
    art: 'feuerwehr',
    keywords: ['feuerwehr', 'feuer', 'feuerwehrauto', 'löschzug', 'drehleiter', 'brand', 'tatütata'],
    videos: [
      { id: 'ToPFa99K-n4', title: 'Der Elefant: Was ist das? Ein Feuerwehrauto' },
      { id: 'ZWG0NsGoGFg', title: 'Moritz und die Maschinen: Bei der Feuerwehr' },
      { id: '5wfz7Ve0kP8', title: 'Die Maus: Die Fahrzeuge der Feuerwehr' },
      { id: 'fC5Gz9uNLA8', title: 'Der Elefant: Die Flughafenfeuerwehr' },
      { id: 'FiVAdV7awtM', title: 'Der Elefant: Eine Rettungsübung' },
      { id: 'O5d0PghXrww', title: 'Die Maus: Wie löscht man ein Feuer?' },
      { id: 'ay2fc3XO9Yg', title: 'Die Maus: Ein Feuerwehrauto wird einsatzbereit' },
      { id: 'Nx_db5IX8kI', title: 'Die Maus: Wie wird ein Feuerwehrauto gebaut?' },
      { id: 'LlZKyPK_zZU', title: 'Die Maus: Wie wird die Feuerwehrleiter gebaut?' },
      { id: '4keS4prD-kA', title: 'Checkerin Marina: Der Feuerwehr-Check' },
    ],
  },
  {
    id: 'muell',
    name: 'Müllauto',
    color: '#12a89d',
    ink: WHITE,
    art: 'muell',
    keywords: ['müll', 'müllauto', 'müllwagen', 'müllabfuhr', 'mülltonne', 'abfall', 'recycling', 'kehrmaschine'],
    videos: [
      { id: 'ZPc9sx14KzQ', title: 'Moritz und die Maschinen: Der Müllwagen' },
      { id: 'W42ouGYm6L4', title: 'Kinderreporter Mika bei der Müllabfuhr' },
      { id: 'kBVTTnW3D3A', title: 'Das Müllauto leert die Papiertonnen' },
      { id: '_GZUCJuyJeU', title: 'Die Maus: Wie funktioniert eine Kehrmaschine?' },
      { id: 'zPbteR737Gc', title: 'Die Maus: So funktioniert ein Saugbagger' },
      { id: 'nrtgdsW54nw', title: 'Der Elefant: Wie wird Müll getrennt?' },
      { id: 'UMVyEvymYdI', title: 'Der Elefant: Auf dem Wertstoffhof' },
      { id: 'Zz4r-fSHM80', title: 'Der Elefant: Vom Altglascontainer zur neuen Flasche' },
    ],
  },
  {
    id: 'zug',
    name: 'Eisenbahn',
    color: '#8ac926',
    ink: DARK,
    art: 'zug',
    keywords: ['zug', 'züge', 'eisenbahn', 'bahn', 'lok', 'lokomotive', 'dampflok', 'ice', 'straßenbahn', 'tram', 'u-bahn'],
    videos: [
      { id: 'RK9zlAIYMhI', title: 'Moritz und die Lok 1: Wie funktioniert eine Lok?' },
      { id: 'n_XadHu7NF0', title: 'Moritz und die Lok 2: Die Lok fährt los' },
      { id: 'YD744lSlibw', title: 'Moritz und die Lok 3: Die Drehscheibe' },
      { id: 'eR4S3oMS_Ik', title: 'Moritz und die Lok 4: Auf großer Fahrt' },
      { id: 'ZiEMVXNB660', title: 'Moritz und die Lok 5: Rundfahrt mit dem Elefantenexpress' },
      { id: 'A0iq7oc4aDY', title: 'Der Elefant: Wie werden Züge sauber gemacht?' },
      { id: 'HTxMlC7hzSU', title: 'Die Maus: Wie funktioniert ein Bahnübergang?' },
      { id: 'A2k4DhznQuU', title: 'Die Maus: Wie wäscht man einen Zug?' },
      { id: 'azgnm9ugBDw', title: 'Die Maus: Die Waggons in die richtige Reihenfolge' },
      { id: 'DGhb_ZqUKT4', title: 'Checker Can: Der Zug-Check' },
    ],
  },
  {
    id: 'flugzeug',
    name: 'Flugzeuge',
    color: '#4cc9f0',
    ink: DARK,
    art: 'flugzeug',
    keywords: ['flugzeug', 'flieger', 'fliegen', 'flughafen', 'jet', 'airbus', 'zeppelin'],
    videos: [
      { id: 'Tkr3ZJ0ZnNk', title: 'Die Maus: Wie kommt das Flugzeug auf die Startbahn?' },
      { id: 'y8es4t7lFZI', title: 'SRF Kids: Wie fliegt ein Flugzeug?' },
      { id: 'FonCJizfHVg', title: 'Woozle Goozle: Was passiert am Flughafen?' },
      { id: 'HVUD8MYdfV0', title: 'Die Maus: So wird ein Zeppelin gebaut' },
      { id: 'lSCS2-J9jS4', title: 'Die Maus: Das Forschungsflugzeug SOFIA' },
      { id: 'i8V-ot7hVUI', title: 'Checker Julian: Der Flugzeug-Check' },
      { id: 'JGJuiTGMHis', title: 'Checker Can: Der Flughafen-Check' },
      { id: 'U5e1b7f2AvU', title: 'Checker Tobi: Der Traum vom Fliegen' },
    ],
  },
  {
    id: 'schiff',
    name: 'Schiffe',
    color: '#1d4e89',
    ink: WHITE,
    art: 'schiff',
    keywords: ['schiff', 'boot', 'hafen', 'fähre', 'segel', 'segelboot', 'dampfer', 'kapitän', 'u-boot'],
    videos: [
      { id: 'erVJrIxWKCw', title: 'Moritz und die Maschinen: Mit dem Binnenschiff' },
      { id: 'TpQslgajnf8', title: 'Der Elefant: Wie kommt ein Schiff durch die Schleuse?' },
      { id: 'Fv0aUDUhtUg', title: 'Der Elefant: Mit der Fähre über den Rhein' },
      { id: 'NHuodG_hFnQ', title: 'Der Elefant: Ein Boot aus Papier' },
      { id: 'WD0-di_liH0', title: 'Die Maus: Wie funktioniert ein Schiffshebewerk?' },
      { id: 'Wk0n9B4Sgho', title: 'Die Maus: Was macht die Rheinkrake?' },
      { id: 'BnHVaKwb-YA', title: 'Checker Can: Wer passt auf im Hafen?' },
      { id: 'q71DOQ49YPA', title: 'Checker Julian: Der Seenotrettungs-Check' },
      { id: 'I37Ntj-a7Ws', title: 'Checker Can: Der Ozeanriesen-Check' },
      { id: 'bJbemP0kT3Y', title: 'Checker Julian: Der Schiffbau-Check' },
    ],
  },
  {
    id: 'polizei',
    name: 'Polizei',
    color: '#ef476f',
    ink: WHITE,
    art: 'polizei',
    keywords: ['polizei', 'polizeiauto', 'polizist', 'blaulicht', 'streife', 'martinshorn'],
    videos: [
      { id: 'Jtn_CYAJ94s', title: 'Hallo, was machst du? Ein Tag als Polizistin' },
      { id: 'wskI33DOAfk', title: 'Ein Tag mit Polizeipferden' },
      { id: '2jELAmI0Og4', title: 'Auf Streife mit der Reiterstaffel' },
      { id: 'yZ08l8ypLZQ', title: 'Der neue Polizeihubschrauber fliegt' },
      { id: '70SSyNPc79E', title: 'Dein großer Tag: Lucas bei der Polizei' },
      { id: 'Hp8S7-WjaCM', title: 'Checker Julian: Der Polizei-Check' },
      { id: 'SyL1GEoNBIM', title: 'Checker Can: Der Blaulicht-Check' },
    ],
  },
  {
    id: 'autos',
    name: 'Autos',
    color: '#3d405b',
    ink: WHITE,
    art: 'autos',
    keywords: ['auto', 'autos', 'lkw', 'laster', 'lastwagen', 'bus', 'krankenwagen', 'rettungswagen', 'abschleppwagen', 'waschanlage', 'waschstraße', 'fahrzeug', 'straße'],
    videos: [
      { id: 'eWV9jjNPkqU', title: 'Moritz und die Maschinen: Der Abschleppwagen' },
      { id: 'dJFgx6t8V80', title: 'Moritz und die Maschinen: In der Waschstraße' },
      { id: 'B40SejT6NdQ', title: 'Moritz und die Maschinen: Im Rettungswagen' },
      { id: 'wMlI9cU3-DU', title: 'Moritz und die Maschinen: Der Schwertransport' },
      { id: 'taLAixdnkA4', title: 'Moritz und die Maschinen: Die Eismaschine in der Eishalle' },
      { id: '-aAsJd32lAo', title: 'Die Maus: Wie baut man ein Rutscheauto?' },
      { id: 'VDRSOKQ6CP8', title: 'Der Elefant: Schlaglöcher reparieren' },
      { id: 'NaojZ8CBZ3M', title: 'Die Maus: Wie kommen die Streifen auf die Autobahn?' },
      { id: 'ZSgJwnU84dI', title: 'Checker Tobi: Der LKW-Check' },
      { id: 'DGKcYaJaOeU', title: 'Checker Tobi: Der Bus-Check' },
      { id: 'EXBf3uuks2U', title: 'Checker Tobi: Der Spezialfahrzeuge-Check' },
    ],
  },
];

/** Beim ersten Start sichtbar, in dieser Reihenfolge. */
export const DEFAULT_CATEGORY_IDS = ['heli', 'tiere', 'glocken', 'traktor', 'bagger'];

/** Farben für eigene Kategorien, der Reihe nach vergeben. */
export const CUSTOM_COLORS = ['#f15bb5', '#00a6fb', '#9b5de5', '#06a77d', '#ff7f51', '#577590', '#e9b10a', '#d62828'];

/** Suchwörter für Bilder ohne eigene Katalog-Kategorie. */
export const EXTRA_ART_KEYWORDS = { kind: ['kind', 'kinder', 'moritz', 'junge', 'mädchen', 'baby', 'spielplatz'] };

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
