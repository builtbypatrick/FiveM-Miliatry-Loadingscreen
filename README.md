# Military Loading Screen - FiveM ESX Legacy

Ein militaerisch gestaltetes Loading Screen fuer FiveM ESX Legacy Server.

## Installation

1. Den Ordner `military-loadingscreen` in deinen `resources` Ordner kopieren
2. Deine MP3 Dateien in den `sounds` Ordner legen:
   - `sounds/song1.mp3`
   - `sounds/song2.mp3`
   - `sounds/song3.mp3`
3. Deine Hintergrundvideo als `BG.mp4` in den Hauptordner legen
4. In `server.cfg` hinzufuegen: `ensure military-loadingscreen`

## Konfiguration

### Songs anpassen
In `config.js` die Song-Namen aendern:
```javascript
songs: [
    { name: 'Mein Song 1', file: 'sounds/song1.mp3' },
    { name: 'Mein Song 2', file: 'sounds/song2.mp3' },
    { name: 'Mein Song 3', file: 'sounds/song3.mp3' }
]
```

### Server Name aendern
In `config.js`:
```javascript
serverName: 'MEIN SERVER',
serverTagline: 'MEIN SLOGAN'
```

### Lade-Texte anpassen
In `config.js` die `loadingTips` Array aendern.

## Tastatur-Shortcuts

- `Leertaste` - Play/Pause
- `Pfeil links` - Vorheriger Song
- `Pfeil rechts` - Naechster Song
- `Pfeil hoch/runter` - Lautstaerke aendern
- `M` - Stumm schalten

## Features

- Militaerisch-gruenes Design mit Gold-Akzenten
- Hintergrundvideo (BG.mp4)
- 3 MP3 Songs mit Music Player
- Lautstaerke-Regler
- Scanline-Effekt
- Ladefortschrittsbalken
- Zufaellige Lade-Texte
- ESX Legacy kompatibel

## Ordnerstruktur

```
military-loadingscreen/
├── fxmanifest.lua
├── index.html
├── style.css
├── script.js
├── config.js
├── BG.mp4
├── sounds/
│   ├── song1.mp3
│   ├── song2.mp3
│   └── song3.mp3
└── img/
    └── (optionale Bilder)
```
