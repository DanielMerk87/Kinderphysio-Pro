# KinderPhysio Pro – Startversion 0.2.0

**Zweck:** Offline-Wissens- und Ideensammlung für ein Team in der pädiatrischen Physiotherapie.
Keine Patientenverwaltung, keine Patientenakten, keine digitalen Befund- oder Dokumentationsbögen.

## Inhalt
- 82 lokal gebündelte Wissens- und Ideenkarten
- Entwicklungsatlas 0–36 Monate (37 Monatskarten)
- 9 weitere Themenbereiche
- Suche und Filter nach Thema/Inhaltstyp
- Merkliste (lokal auf dem Gerät gespeichert)
- Detailansichten mit Zielen, Material, Durchführung, Varianten, Beobachtung, Sicherheit und Quellenhinweisen

## Voraussetzungen
- Node.js (empfohlen: aktuelle LTS-Version)
- npm
- Für den iPhone-Test: Expo Go aus dem App Store
- Für native Builds/Verteilung: Expo EAS und ggf. Apple Developer Account

## Lokal starten (Mac/Windows/Linux)
1. ZIP entpacken.
2. Im Projektordner ein Terminal öffnen.
3. `npm install`
4. `npx expo start`
5. Expo Go auf dem iPhone öffnen und den QR-Code scannen (iPhone und Entwicklungsrechner im selben Netzwerk; alternativ Tunnelmodus mit `npx expo start --tunnel`).

Android: `npx expo start` und QR-Code mit Expo Go auf Android scannen.

## Wenn nur ein iPhone vorhanden ist
Dieses ZIP ist Quellcode und kann nicht durch Antippen direkt als App installiert werden. Für einen reinen iPhone-Workflow ist ein Cloud-Entwicklungsweg nötig, z. B. Expo Snack für einen schnellen Funktionstest oder ein Git-Repository plus Expo EAS Build für eine installierbare Test-App. Der Snack-Weg kann das Projekt erfordern, Dateien einzeln hochzuladen und Abhängigkeiten einzurichten; er ist kein Ersatz für einen signierten App-Build. Für eine teamweit installierbare iOS-App ist ein passender Apple-Distributionsweg erforderlich. Android-Teamgeräte benötigen zusätzlich einen Android-Build.

## Offline-Verhalten
Die 82 Karten liegen im App-Bundle und sind nach der Installation ohne Internet lesbar. Die Merkliste wird lokal gespeichert. Neue Inhalte, KI-Funktionen, Recherche und geräteübergreifende Synchronisation sind in dieser Startversion nicht enthalten.

## Fachlicher Status / Sicherheit
Die Inhalte sind redaktionelle Entwürfe und keine individuelle Therapieanweisung. Vor klinischer Nutzung und Veröffentlichung müssen sie durch qualifiziertes Fachpersonal geprüft werden. Altersangaben sind Orientierung und keine starren Sollwerte. Bei Warnzeichen, atypischem Verlauf oder Unsicherheit ist eine ärztliche/entsprechende fachliche Abklärung erforderlich. Schlafempfehlungen für Säuglinge bleiben: Rückenlage auf fester, flacher, freier Unterlage; Bauchlage ausschließlich wach und direkt beaufsichtigt.

## Technischer Status
- Expo SDK 54 / React Native 0.81 / React 19 (Abhängigkeiten wie im Projekt manifestiert)
- Version: 0.2.0
- Dies ist eine startfähige Entwickler-/Testversion, kein fertiger Store-Release.
- Noch nicht enthalten: Benutzerkonten, Teamrollen, Admin-Freigabe-Workflow, Cloud-Synchronisierung, verschlüsselte Datenbank, automatische Updates oder produktionsreife Backups.
- Keine Patientendaten in diese Version eingeben.

## Projektstruktur
- `App.js` – App-Oberfläche und Interaktionen
- `src/data/content.json` – lokal gebündelte Wissensbibliothek
- `app.json` – Expo-App-Konfiguration
- `package.json` – Abhängigkeiten und Startskripte
