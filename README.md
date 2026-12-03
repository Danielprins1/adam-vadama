# Adam v’Adama — reisomgeving (demo, fase 1)

Mobile-first webapp voor deelnemers, ouders en madrichiem van Adam v’Adama (27 december 2026 – 3 januari 2027).
Dit is een **demo**: alle planning, blogteksten, stops en muziek zijn fictief of placeholder. Er worden geen persoonsgegevens verzameld.

## Starten

```bash
npm install
npm run dev        # lokale ontwikkelserver
npm run build      # typecheck + productiebuild in dist/
npm run preview    # productiebuild lokaal bekijken
```

Node 20+ aanbevolen. `dist/` is een statische site en kan op elke HTTPS-host (Netlify, Vercel, GitHub Pages) worden gezet. Door `base: './'` werkt hij ook vanuit een submap.

## Structuur

```
src/
  assets/logo.ts        vectortrace van jnf-logo.png + exacte Davidster (negatieve ruimte)
  assets/photos/        placeholderbeelden (800w + 1600w webp)
  data/                 trip-config, agenda (fictief), paklijst, woorden, blog- en muziek-adapters
  i18n/                 nl (standaard), en/he voorbereid; setLocale() zet lang + dir
  lib/                  hash-router, localStorage, tijdzones (Intl), motion, timeline-layout
  components/           NavBar (Liquid Glass), BottomSheet, Countdown, Player, Toast, Dialog …
  screens/              Splash, Welcome, Home, Prep (formulieren/vluchten/paklijst/installeren),
                        Agenda, Blog, Dictionary (+ Flashcards), Shiron (+ NuSpeelt, Vinyl)
  styles/tokens.css     design tokens (kleur, type, radius, motion, glass)
  styles/app.css        componentstijlen, tablet- en desktoplayouts, reduced motion
public/                 manifest, app-iconen, service worker
```

## Ontwerpkeuzes

- **Kleur**: JNF-groen `#02AE6E` is gesampled uit het aangeleverde logo. Omdat dat groen op wit maar ~2,9:1 contrast haalt, gebruiken tekst, knoppen en actieve staten een dieper groen `#00794B` (≈5,4:1, WCAG AA). Wit als basis, bijna-zwart `#121412` voor tekst.
- **Type**: Geist (variabel, tabulaire cijfers voor countdown/tijden) + Noto Sans Hebrew voor Hebreeuws (RTL per tekstblok). Beide meegebundeld via Fontsource, geen externe requests.
- **Iconen**: één lijnset (Lucide), stroke 1.75. Geen emoji.
- **Splash**: het logo is gevectoriseerd; de Davidster is gereconstrueerd uit de rechte randen in het logo (middelpunt 249,6 / 376,8, straal 63,5 in logo-coördinaten) en wordt een gat in een SVG-mask. Eerst kleurt de ster van wit naar transparant, daarna schaalt alles vanuit het exacte stermiddelpunt (logaritmische zoom) tot het gat het scherm bedekt. Overslaan-knop; bij reduced motion een korte fade. Onboarding één keer per apparaat (`localStorage`).
- **Welkom**: de vijf blad/druppelvormen uit het logo zijn uitvergrote fotomaskers op één landschap.
- **Navigatie**: zwevende Liquid Glass-pil met vijf iconen en meebewegende actieve cirkel (spring). Op desktop (≥1024 px) een glazen zijbalk met labels. Fallback zonder `backdrop-filter`: bijna-ondoorzichtig wit.
- **Routing**: platte hash-routes (`#agenda`, `#paklijst`, `#woorden-slang`, …) zodat browser-back werkt en de app ook in sandboxed previews draait.
- **Agenda**: week begint op zondag; alleen 27 dec – 3 jan selecteerbaar. Momenten = cirkel, activiteit met bekende start/eind = één capsule met hoogte ∝ duur (min. 84 px). Onbekende tijden staan in dagdeel-secties met gestippelde lijn en krijgen nooit een duur. Bottom sheet is niet-modaal (dagselectie blijft bruikbaar via de dagstrip), met sleepgreep, swipe omlaag, sluitknop en Esc. Op desktop staat de dag als vast paneel naast de kalender. Tijdens de reis wordt vandaag (Asia/Jerusalem) automatisch gekozen.
- **Countdown**: telt af tot 27 dec 00:00 Europe/Amsterdam zolang de vertrektijd onbekend is. Exacte tijd instellen in `src/data/trip.ts` (`DEPARTURE_TIME`). Daarna “De reis is begonnen” / “De reis is afgelopen”.
- **Datumgrenzen testen**: zet in de console `localStorage.setItem('adama.debugNow', JSON.stringify('2026-12-29T08:00:00+02:00'))` en herlaad. Verwijder de sleutel om terug te gaan.

## Wat werkt (lokaal, zonder backend)

Splash → welkom → home met live countdown en parallax-carrousel · formulieren (status “Link volgt”) · vluchtkaarten (alles “Nog te bevestigen”, geen nep-status) · paklijst met voortgang, reset-bevestiging en opslag per apparaat · install-instructies iOS/Android · kalender + bottom sheet + tijdlijn · reisblog met schematische kaart ↔ dagkaarten, galerij en lightbox · woordenboek met categorieën, zoeken (Hebreeuws/Nederlands/transliteratie), flashcards (tap/knop/spatie-flip, swipe en pijltjes), favorieten · Shiron-bibliotheek, zoeken, now-playing, songtekst-tabs, mini-player, vinyl-modus met 3D-stapel, shuffle en hoes → plaat → draaitafel-animatie (met overslaan).

Knoppen die nog niet gekoppeld zijn (afspelen, formulierlinks) geven een expliciete melding in plaats van niets te doen.

## Beperkingen van deze demo

- **Beelden** zijn zelf gerenderde landschapsillustraties (er was geen fotobron beschikbaar). Vervang ze door gelicentieerde fotografie in `src/assets/photos/` met dezelfde bestandsnamen. Geen herkenbare minderjarigen gebruiken zonder toestemming.
- **Geen playback**: `DemoMusicProvider` heeft `canPlay = false`; voortgangsbalk is uitgeschakeld en de plaat draait pas als er echte playback is. “Open in Spotify” verschijnt alleen als een track een echte `spotifyUrl` heeft.
- **Geen songteksten**: alleen gelicentieerde teksten toevoegen (veld `lyrics` in `src/data/music.ts`); geen tijdsynchroon scrollen zonder timestamps.
- **Woorden**: spelling en uitspraak nog laten controleren; geen etymologie verzonnen (alleen “ontleend aan het Arabisch” bij jalla en “herkomst nog te controleren” bij bakboek, zoals aangeleverd).
- **Kantel-effect** op de voorbereidingskaarten is optioneel, vraagt toestemming en verschijnt alleen op touch-apparaten met orientation-sensor.
- **PWA**: service worker registreert alleen op een echte HTTPS-origin in een top-level venster en cachet uitsluitend publieke demo-assets. In de Claude-artifactpreview werken service worker, installeren en het kantel-effect niet; de rest wel.

## Volgende stappen

1. Echte fotografie (rechten + ouderlijke toestemming) en eventueel een foto van de madrichiem op het welkomstscherm.
2. Vertrektijd en vluchtgegevens invullen zodra bevestigd; formulierlinks toevoegen.
3. **Fase 2 (niet geïmplementeerd)**: invite-only auth, rollen ouder/deelnemer/madrich, server-side autorisatie per API-call en per foto, private opslag, korte sessies, beheeromgeving voor programma/blog/foto’s, publicatiecontrole, toestemmingsbeheer en verwijderbeleid. Pas daarna het echte rooster en echte blogcontent laden (via een `ApiBlogSource`), en nooit in de publieke repo/build. Een verborgen URL is geen beveiliging.
4. Spotify onderzoeken: OAuth PKCE, Web Playback SDK (Premium, actuele app-toegang en platformvoorwaarden checken), catalogus-zoekfunctie via een `SpotifyProvider` die `MusicProvider` implementeert. Geen secrets in de frontend.
5. Engelse en Hebreeuwse vertalingen afmaken in `src/i18n/` (structuur, `lang`/`dir` en logical properties staan klaar).
