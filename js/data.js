/**
 * Kategorien und vorausgewählte Videos.
 *
 * Alle Videos wurden im Dezember 2026 geprüft: vorhanden und fürs Einbetten freigegeben.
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
      { id: 'HJTb5p6q7dM', title: 'Landung und Start in Wuppertal' },
      { id: 'UNQnGgqF4E4', title: 'Christoph 15 landet mitten in München' },
      { id: 'W6bO5Iz8M6Q', title: 'Christoph Europa 1 startet im Wohngebiet' },
      { id: 'iqYBDHVXedo', title: 'Air Zermatt: Start und Landung in den Bergen' },
      { id: '5_VT1Jr_RtM', title: 'DRF Luftrettung in Delmenhorst' },
      { id: '1U7Bu2pSUwU', title: 'Über 30 Hubschrauber in den Schweizer Alpen' },
      { id: 'ynTYw_kFoCM', title: 'Ruhige Flugzeuge und Hubschrauber' },
    ],
  },
  {
    id: 'tiere',
    name: 'Tiere',
    color: '#27ae60',
    ink: '#ffffff',
    videos: [
      { id: 'Uet0Pe_X3Zc', title: 'Tiere auf dem Bauernhof, ganz ohne Musik' },
      { id: 'uVDXUu5vJs8', title: 'Bauernhoftiere mit Tierstimmen' },
      { id: 'QHdW82ZffGA', title: 'Pferd, Huhn, Kuh und Ziege' },
      { id: 'jTIWZAwRLTo', title: 'Tierkinder: Kälber, Fohlen, Lämmer, Küken' },
      { id: 'jCJDQ4J-VyY', title: '35 echte Tiere und ihre Geräusche' },
      { id: 'UvGZfjOuMXk', title: 'Die Maus: Wie tröten Elefanten?' },
      { id: '4uOuoSRc4a8', title: 'Elefanten für Kleinkinder' },
    ],
  },
  {
    id: 'glocken',
    name: 'Glocken',
    color: '#7a5cf0',
    ink: '#ffffff',
    videos: [
      { id: 'IG8tGIpcZ44', title: 'Sagritz: Glocken im Kirchturm' },
      { id: 'Ima-PDErkng', title: 'Hittisau: Geläute der Pfarrkirche' },
      { id: '8vpc3YFMDBA', title: 'Riezlern: Geläute der Pfarrkirche' },
      { id: 'nVHTl4KVMOs', title: 'Glockentest der Kirchenglocken' },
      { id: 'hKe8s6IwoB4', title: 'Salem: Glocken des Münsters' },
      { id: '0rPHy8-vUlo', title: 'Die Glocken von St Paul’s in London' },
      { id: 'jbtqJWZT_EI', title: 'Kölner Dom im verschneiten Glockenstuhl' },
    ],
  },
  {
    id: 'traktor',
    name: 'Traktoren',
    color: '#e5383b',
    ink: '#ffffff',
    videos: [
      { id: 'KOQ2O8kw4Lg', title: 'Heuernte: Ballen pressen und wickeln' },
      { id: 'ba5F7zlH1wQ', title: 'Grasernte mit vielen Traktoren' },
      { id: 'e12RMlzSqWE', title: 'Weizenernte mit Mähdrescher und Traktor' },
      { id: 'UpCU5F5B5R8', title: 'Gras mähen und schwaden' },
      { id: 'mIo-RUdF6QU', title: 'Tractor Ted: Große Maschinen im Wald' },
      { id: '5VngQ5St6Hk', title: 'Tractor Ted: Tiere und Traktoren' },
      { id: '1uXpB_4yDHA', title: 'John Deere Kids: Echte Traktoren mit Musik' },
    ],
  },
  {
    id: 'bagger',
    name: 'Bagger',
    color: '#ff8a1f',
    ink: '#1f2140',
    videos: [
      { id: 'BT85UbeOpJ0', title: 'Moritz und die Maschinen: Auf der Baustelle' },
      { id: 'tCnesWDXxMI', title: 'Die Maus: Wie steuert man einen Bagger?' },
      { id: 'vNrtyjYrvsY', title: 'Traktoren und Bagger auf der Baustelle' },
      { id: 'zmdXEaLocxQ', title: 'Bagger auf der Großbaustelle' },
      { id: 'Re3Tk-MR-Wg', title: 'Bagger TV: Bagger im Einsatz' },
      { id: 'GYT_Qa6UmMk', title: 'Tractor Ted: Riesige Traktoren und Bagger' },
      { id: '3EX3RVWn5Ok', title: 'John Deere Kids: Große Baumaschinen' },
    ],
  },
];

export const HOLD_CHOICES = [3, 5, 10];

/** @type {{ holdSeconds: number, afterEnd: 'next' | 'repeat' | 'stop', fullscreen: boolean }} */
export const DEFAULT_SETTINGS = {
  holdSeconds: 5,
  afterEnd: 'next',
  fullscreen: true,
};
