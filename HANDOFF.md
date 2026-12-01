# Handoff: Sowly LinkedIn visuals (Thomas Lock)

## Context
Thomas Lock (GTM Engineer & RevOps architect, founder Sowly.ai) gebruikt deze repo
(fork van Remotion) als werkplaats voor LinkedIn-visuals bij zijn posts. Elke visual is
een **zelfstandig Remotion-project in een eigen map** in de root, los van de Remotion
monorepo. Communicatie met Thomas: **Nederlands**.

- Branch: `claude/zealous-galileo-8uhlh8` (alles gecommit en gepusht).
- Gerenderde bestanden (`out/`) en `node_modules/` staan niet in git. Na een nieuwe sessie
  per project `npm install` draaien en opnieuw renderen.

## Projecten (map → wat)
| Map | Post / inhoud | Output |
|---|---|---|
| `dnc-linkedin-visual/` | DNC list vóór outbound | 4:5 PNG + MP4 |
| `offer-linkedin-visual/` | Positionering → offer → levering | 4:5 PNG + MP4 |
| `segment-linkedin-visual/` | Mid-market vs enterprise | 4:5 PNG + MP4 |
| `carousel-linkedin-content/` | Content als voorkant salesmachine, met campagnecijfers | PDF-carrousel 10 slides, 1080×1350 |
| `carousel-gtm-levels/` | Foto-carrousel 3 GTM-levels (Knaek → Jopp → Sowly) | PDF 7 slides |
| `icp-linkedin-visual/` | ICP-ruis → één pagina (Scaling Up) | 4:5 + 1:1 MP4, GIF-loops |
| `revenue-knobs-visual/` | Omzetdoel: knoppen per team, 3,0× → 1,7× demo's | 1:1 MP4 + GIF |
| `gtm-explainer/` | Explainer "GTM Engineering in 1 minuut" (op basis van Clay-blogs) + moodboard | 1:1 MP4, 57 s |
| `matrix-visual/` | Strategie × engineering-matrix met hover-cursor | 1:1 GIF |
| `target-2027-video/` | Omzetdoel 2027 terugrekenen + 4 stappen als trap | 1:1 MP4, 23 s |
| `beachhead-visual/` | TAM/SAM/SOM, 0,6% van 5.000 vs 10% van 300 thuiszorg | 1:1 GIF (laatste werk) |

Elk project heeft een `README.md` met render- en exportcommando's.

## Sowly-huisstijl (in elk project bovenin de code)
- Kleuren: Ink `#0F2A1D`, Deep `#2F6B45`, Sprout `#74BD1F`, Wash `#C8E89A`, Paper `#FBFAF5`,
  Card `#FFFFFF`; Stop `#C4532F` / `#F7E3DA` alleen voor fout/risico.
  (Palet is niet getoetst aan een officiële brand guide.)
- Koppen Helvetica Neue 800 met negatieve letterafstand; monospace-eyebrows in hoofdletters
  met een Sprout-streepje; één kernwoord met Wash-markeerstift.
- Logo `public/sowly-logo.png` rechtsboven (wit op donker via CSS-filter); headshot
  `public/thomas.jpg` rond met Sprout-rand.
- Linkkleur-advies voor Thomas' app: licht `#1F4D31`, donker `#74BD1F`.

## Werkafspraken die Thomas heeft gegeven
- **Formaat:** feedvideo's vierkant 1:1 (1080×1080). GIF's 1200×1200, onder 5 MB, korte
  naadloze loop die begint en eindigt op de complete visual. Carrousels 4:5 als PDF met
  pagina's van precies 1080×1350 (img2pdf met 72 dpi).
- **Eerste frame = complete visual**, want dat is de preview/thumbnail op LinkedIn. Lever een
  PNG van frame 0 mee als thumbnail.
- **MP4 voor LinkedIn:** opnieuw encoden naar één H.264 `yuv420p`-spoor met AAC en
  `-movflags +faststart`. Geen cover-afbeelding in de MP4 inbouwen: daardoor weigerde
  LinkedIn de upload.
- **Tekst:** geen letterlijke kopie van de post; de visual moet aanvullen. Geen AI- of
  vertaaltoon: draai de humanizer-skill over de teksten (geen drietallen, slogans of
  vertaalde beeldspraak).
- **Sowly beperkt:** bij algemene uitleg alleen "hoe Sowly het doet" + afsluiter.
- **CTA:** zacht ("Volg mij voor meer GTM- en RevOps-plays"), geen harde verkoopvraag.
- Cijfers die niet uit de post komen altijd als voorbeeld benoemen.

## Technisch
- Chromium voor Remotion:
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  (het pad wisselt per container: check `ls /opt/pw-browsers/`).
- ffmpeg: de binary in `node_modules/@remotion/compositor-*/` met `LD_LIBRARY_PATH` naar
  die map. Dit is een minimale build zonder o.a. de `tile`-filter.
- Netwerk: sowly.ai en clay.com zijn geblokkeerd in deze omgeving. Thomas plakt content of
  bestanden in de chat.
- Python-beeldbewerking: `pip install pillow` (en `pillow-heif` voor iPhone-foto's).

## Open punten
- Beachhead-GIF: Thomas heeft de herschreven teksten nog niet goedgekeurd.
- Bijna-gestelde vraag: humanizer ook over eerdere visuals (o.a. de 2027-thumbnail)?
- Aangeboden, nog niet gedaan: één gedeeld stijlbestand of brand guide-pagina voor Sowly.
- DNC-video opent nog niet met de complete visual als eerste frame.
- Privacy: `thomas.jpg`, campagne-screenshots en de proostfoto (met een tweede persoon)
  staan in git; Thomas heeft hier nog niet op gereageerd.
