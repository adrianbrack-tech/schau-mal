# Schau mal!

Eine kleine Web-App (PWA) für Kleinkinder: Videos von Hubschraubern, Tieren, Glocken, Traktoren und Baggern. Im Eltern-Bereich lassen sich weitere Kategorien hinzufügen oder eigene anlegen.

**Die Sperre:** Läuft ein Video, kommt das Kind an keinen YouTube-Knopf. Die Knöpfe (Pause, Schließen, Vor/Zurück, Ton, Vollbild) erscheinen erst, wenn man **doppelt auf den Bildschirm tippt**. Ein einfacher Tipp blendet sie wieder aus. Und auch dann reagiert ein Knopf erst, wenn man ihn **dreimal schnell antippt**. Ein Ring um den Knopf zeigt, wie viele Tipps noch fehlen. Im Eltern-Bereich lässt sich stattdessen Gedrückthalten (3, 5 oder 10 Sekunden) einstellen.

## Was die App kann

- 5 Kategorien beim ersten Start, 7 weitere fertig zum Hinzufügen: Feuerwehr, Müllauto, Eisenbahn, Flugzeuge, Schiffe, Polizei, Autos. Zusammen über 100 ausgewählte Videos, überwiegend echte Aufnahmen und Sendungen von Die Maus, Der Elefant und Checker. Alle im Dezember 2026 geprüft: vorhanden, fürs Einbetten freigegeben und im Test ohne Werbung. Jedes Video steht nur in einer Kategorie.
- Alle 22 Folgen „Moritz und die Maschinen“ (Der Elefant, WDR) sind auf die passenden Kategorien verteilt: Bagger, Traktoren, Feuerwehr, Müllauto, Eisenbahn, Schiffe und Autos.
- Gesperrter Player:
  - Eine unsichtbare Schicht liegt über dem YouTube-Video. Tipps erreichen YouTube nie, also gibt es keine Links zu YouTube, keine Vorschläge, kein Teilen.
  - YouTube-Tastenkürzel sind aus. Andere Tasten werden verschluckt.
  - Die Zurück-Taste und Wischgeste unter Android schließen das Video nicht.
  - Der Bildschirm bleibt an, solange ein Video läuft (Wake Lock).
  - Am Ende eines Videos zeigt die App ihren eigenen Abschluss statt der YouTube-Vorschläge.
- **Eltern-Bereich** (Knopf „Eltern“ oben rechts, ebenfalls dreimal schnell tippen):
  - Knöpfe auslösen durch: dreimal tippen (Standard) oder 3, 5 bzw. 10 Sekunden halten
  - Wenn ein Video zu Ende ist: nächstes Video, wiederholen oder anhalten
  - Vollbild beim Start an oder aus
  - Kategorien entfernen (mit Rückgängig) und fertige Kategorien mit einem Tipp hinzufügen, jeweils mit Videos und eigenem Bild
  - Eigene Kategorie anlegen: Die App erkennt den Namen. „Züge“ schlägt die fertige Kategorie Eisenbahn vor. Für Namen ohne fertige Kategorie fügst du die Videos per Link hinzu.
  - Das Bild sucht die App automatisch zum Namen aus: zuerst aus den eigenen Illustrationen („Polizeiauto“ → Polizei), sonst aus rund 1.170 Emojis mit deutschen Suchwörtern, im gleichen Sticker-Stil („Dinos“ → 🦖, „Kräne“ → 🏗️, „Kinderlieder“ → 🎵). Passende Alternativen stehen zur Auswahl. Findet sie nichts, gibt es den Fernseher. Das läuft komplett auf dem Gerät, ohne KI-Dienst und ohne Internet.
  - Eigene YouTube-Links hinzufügen, Videos entfernen (mit Rückgängig), Kategorien und Videos auf den Anfang zurücksetzen
- Installierbar auf dem Home-Bildschirm. Startet dann ohne Adressleiste und lädt auch bei schwachem Netz sofort.
- Hell und dunkel, für Handy, Tablet und Computer, mit Tastatur und Screenreader bedienbar.

## Online stellen (nötig, damit YouTube abspielt)

YouTube spielt eingebettete Videos nur auf einer echten Webadresse ab (https), nicht als lokal geöffnete Datei. Der Ordner muss also einmal auf einen kostenlosen Webspace:

**Variante A: Netlify Drop (am einfachsten, ca. 2 Minuten)**
1. https://app.netlify.com/drop öffnen und kostenlos anmelden.
2. Den Ordner `schau-mal` (entpackt) ins Browserfenster ziehen.
3. Die angezeigte Adresse (z. B. `https://xyz.netlify.app`) auf dem Tablet öffnen.

**Variante B: GitHub Pages**
1. Neues Repository anlegen und den Inhalt des Ordners hochladen.
2. Settings › Pages › Branch `main` / Ordner `/ (root)` wählen.
3. Nach etwa einer Minute ist die App unter `https://<name>.github.io/<repo>/` erreichbar.

Jeder andere statische Webspace mit https geht auch. Es gibt keinen Server-Code und keinen Build-Schritt.

**Zum Ausprobieren auf dem eigenen Computer:** im Ordner `python3 -m http.server 8080` starten und `http://localhost:8080` öffnen.

## Auf dem Gerät einrichten

1. Adresse im Browser öffnen (iPhone/iPad: Safari, Android: Chrome).
2. **Zum Home-Bildschirm hinzufügen**: Safari › Teilen › „Zum Home-Bildschirm“, bzw. Chrome › Menü › „App installieren“.
3. **Gerät sperren:** Eine Web-App kann die Home-Taste und die Wischgesten des Systems nicht blockieren. Dafür gibt es eingebaute Funktionen:
   - **iPhone/iPad – Geführter Zugriff:** Einstellungen › Bedienungshilfen › Geführter Zugriff einschalten. App öffnen, dreimal die Seitentaste (oder Home-Taste) drücken, Start.
   - **Android – App anpinnen:** Einstellungen › Sicherheit › „App anpinnen“ (je nach Hersteller auch „Bildschirm fixieren“). In der App-Übersicht auf das App-Symbol tippen › Anpinnen.

Mit App-Sperre plus Geführtem Zugriff oder App-Anpinnen kann das Kind weder das Video beenden noch die App verlassen.

## Hinweise

- **Ton:** Chrome und Android starten das Video direkt mit Ton. Blockiert ein Browser das, startet das Video stumm und zeigt „Tippen für Ton“. Ein Tipp irgendwo aufs Video schaltet den Ton ein.
- **Vollbild:** Auf dem iPhone erlaubt Safari Webseiten kein echtes Vollbild. Als Home-Bildschirm-App läuft sie dort aber ohne Adressleiste. Wo der Browser kein Vollbild kann, blendet die App den Knopf aus.
- **Datenschutz:** Videos werden über `youtube-nocookie.com` eingebettet. Die Schrift liegt lokal in der App, Google Fonts wird nicht geladen. Auswahl und Einstellungen bleiben nur auf dem jeweiligen Gerät (localStorage).
- **Werbung:** Ob YouTube vor einem Video Werbung einspielt, entscheidet der Kanal, nicht die App. Die Standardvideos sind so gewählt, dass im Test keine Werbung lief, überwiegend von öffentlich-rechtlichen Kanälen. Werbung wird von YouTube aber zufällig ausgespielt, eine Garantie gibt es also nicht. Läuft doch einmal Werbung, zeigt die App sie so, wie YouTube sie liefert. Anklicken oder Überspringen kann das Kind sie nicht, weil auch hier kein Tipp bei YouTube ankommt.
- **Videos verschwinden:** Wird ein Video auf YouTube gelöscht oder fürs Einbetten gesperrt, überspringt der Player es automatisch. Im Eltern-Bereich lässt es sich entfernen.

## Aufbau

```
index.html            Seite mit Startansicht, Player und Eltern-Dialog
css/app.css           Gestaltung (Custom Properties, light-dark(), Container mit Safe Areas)
js/app.js             Ablauf: Kategorien, Videoliste, Player-Steuerung, Eltern-Bereich
js/hold.js            Gesicherte Knöpfe: dreimal tippen oder gedrückt halten (Pointer Events + Tastatur)
js/youtube.js         Hülle um die YouTube IFrame API (Player wird einmal angelegt)
js/store.js           Speicherung in localStorage, YouTube-Link-Parser
js/data.js            Katalog aller Kategorien (Farben, Bild, Suchwörter, Videos), Standard-Einstellungen
js/art.js             SVG-Illustrationen, Symbole und Emoji-Bilder
js/icons.js           Bild zum Kategorie-Namen finden (Illustrationen und Emojis)
js/emoji-de.js        Emoji-Liste mit deutschen Namen und Suchwörtern (erzeugt, wird erst im Eltern-Bereich geladen)
tools/build-emoji.mjs Erzeugt js/emoji-de.js aus emojibase-data
sw.js                 Service Worker (App-Dateien offline, Vorschaubilder im Cache)
manifest.webmanifest  PWA-Manifest
fonts/, icons/        Schrift (Fredoka) und App-Symbole
```

Reines HTML, CSS und JavaScript (ES-Module), ohne Framework und ohne Build-Werkzeuge. Nur die Emoji-Liste wird einmalig erzeugt (Anleitung oben in `tools/build-emoji.mjs`). Ihre deutschen Namen und Suchwörter stammen aus [emojibase-data](https://github.com/milesj/emojibase) (MIT-Lizenz), das sie aus Unicode CLDR übernimmt. Enthalten sind Emojis bis Version 14, damit sie auch auf älteren Geräten erscheinen. Wer die Standardvideos ändern will, bearbeitet `js/data.js`. Nach Änderungen an Dateien in `sw.js` die Konstante `VERSION` erhöhen, damit installierte Apps die neue Fassung laden.
