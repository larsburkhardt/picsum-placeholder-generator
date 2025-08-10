# Picsum Placeholder Generator

## Über die Erweiterung

Der **Picsum Placeholder Generator** ermöglicht, schnell und einfach Platzhalterbilder über die Picsum Photos API zu generieren. Die Bilder können dann als zip herunterlgeladen werden

### Funktionen:
- ✅ Generierung von Farb- oder Graustufenbildern
- ✅ Anpassbare Bildgrößen (Breite und Höhe)
- ✅ Mehrere Bilder gleichzeitig generieren (1-20 Bilder)
- ✅ Einzelne Bilder direkt herunterladen
- ✅ Mehrere Bilder als ZIP-Archiv herunterladen
- ✅ Kompatibel mit Chrome Manifest V3

## Installation

### Schritt 1: Entwicklermodus aktivieren
1. Nach dem Klonen/Download: Chrome öffnen und `chrome://extensions/` aufrufen
2. **Entwicklermodus** aktivieren (in der oberen rechten Ecke)

### Schritt 2: Erweiterung laden
1. Links oben auf **"Entpackte Erweiterung laden"** klicken
2. Den heruntergeladenen Ordner `picsum-chrome-extension` auswählen (Wichtig: Der Ordner darf nicht verschoben werden, sonst vorher an einen geeigneten Ort verschieben)
3. Die Erweiterung wird automatisch installiert und aktiviert

## Technische Details

### Dateien der Erweiterung:
- `manifest.json` - Konfiguration der Erweiterung (Manifest V3)
- `popup.html` - Benutzeroberfläche
- `popup.css` - Styling
- `popup.js` - Funktionalität und API-Integration
- `jszip.min.js` - ZIP-Bibliothek für Archiv-Downloads
- `icons/` - Erweiterungssymbole in verschiedenen Größen

### API-Integration:
- Verwendet die Picsum Photos API (https://picsum.photos)
- Unterstützt CORS durch entsprechende Manifest-Berechtigungen
- Zufällige Bildgenerierung mit eindeutigen Seeds

### Sicherheit:
- Manifest V3 kompatibel
- Nur notwendige Berechtigungen angefordert
- Sichere API-Aufrufe ohne Authentifizierung erforderlich

## Fehlerbehebung

### Problem: Erweiterung lädt nicht
- Entwicklermodus aktiviert?
- Alle Dateien im Erweiterungsordner vorhanden?

### Problem: Bilder werden nicht generiert
- Internetverbindung
- Picsum Photos API muss erreichbar sein (ist sie normalerweise ;) )

### Problem: Download funktioniert nicht
- Überprüfen Sie die Browser-Download-Einstellungen
- Stellen Sie sicher, dass Downloads nicht blockiert werden

## Support

Ich biete keinen Support an - die Erweiterung ist nur ein Nebenprodukt während meiner Arbeit. Du kannst sie gerne forken, verändern etc - feel free!

## Lizenz

Diese Erweiterung verwendet:
- JSZip (MIT/GPL Lizenz) für ZIP-Funktionalität
- Picsum Photos API (kostenlos verfügbar)

---

**Viel Spaß damit,**
**LG Lars**

